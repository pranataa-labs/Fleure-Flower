use laravel::auth::Auth;
use laravel::auth::social::{self, Provider};
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::str;
use laravel::validation::ValidRequest;

use crate::http::handlers::home;
use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct LoginInput {
    #[transform(lowercase)]
    #[validate(required, email)]
    pub email: String,
    #[validate(required)]
    pub password: Password,
    #[serde(default)]
    pub remember: bool,
}

#[laravel::input]
#[validate(anyone)]
pub struct RegisterInput {
    #[validate(required, max_length(100))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    pub email: String,
    #[validate(required, password, confirmed)]
    pub password: Password,
}

#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("Auth/Login", props! {})
}

pub async fn login(auth: Auth<User>, input: ValidRequest<LoginInput>) -> laravel::Result<Redirect> {
    let (form, request) = input.into_parts();
    let limit = Limit::per_minute(5);
    let key = format!("login:{}|{}", form.email, request.ip());

    rate_limit::check(&key, limit).await??;

    if let Err(error) = auth
        .attempt(&form.email, &form.password)
        .remember(form.remember)
        .await
    {
        rate_limit::hit(&key, limit).await?;
        return Err(error);
    }

    rate_limit::clear(&key).await?;
    Ok(Redirect::intended(home::index, ()))
}

pub async fn show_register() -> Page {
    inertia::render("Auth/Register", props! {})
}

pub async fn register(
    auth: Auth<User>,
    input: ValidRequest<RegisterInput>,
) -> laravel::Result<Redirect> {
    let (form, request) = input.into_parts();
    let key = format!("register:{}", request.ip());
    rate_limit::attempt(&key, Limit::per_minute(5)).await??;

    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    auth.login(&user).await?;
    Ok(redirect!(home::index))
}

pub async fn logout(auth: Auth<User>) -> laravel::Result<Redirect> {
    auth.logout().await?;
    Ok(redirect!(home::index))
}

pub async fn google_redirect() -> laravel::Result<Redirect> {
    social::redirect(Provider::GOOGLE)
}

pub async fn google_callback(auth: Auth<User>) -> laravel::Result<Redirect> {
    let profile = social::user(Provider::GOOGLE).await?;
    let Some(email) = profile.verified_email() else {
        return Ok(
            redirect!(show_login).with("error", "Email Google Anda belum terverifikasi."),
        );
    };

    let user = if let Some(mut existing) = User::first_where(User::email.eq(email)).await? {
        update!(existing {
            google_id: Some(profile.id.clone()),
            avatar: profile.avatar.clone(),
        })
        .await?;
        existing
    } else {
        let random_pw = str::random(32);
        create!(User {
            name: profile.name.as_deref().unwrap_or("Pelanggan"),
            email: email,
            password: random_pw.as_str(),
            google_id: Some(profile.id.clone()),
            avatar: profile.avatar.clone(),
            email_verified_at: Some(laravel::now()),
        })
        .await?
    };

    auth.login(&user).remember(true).await?;
    Ok(Redirect::intended(home::index, ()))
}
