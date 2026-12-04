use laravel::hash::{self, Password};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::ValidRequest;

use crate::models::Admin;
use crate::support::admin_prefix;

#[laravel::input]
#[validate(anyone)]
pub struct AdminLoginInput {
    #[validate(required)]
    pub username: String,
    #[validate(required)]
    pub password: Password,
}

pub async fn show_login(session: Session) -> laravel::Result<Response> {
    if session.get::<u64>("admin_id").is_some() {
        return Ok(Redirect::to(format!("/{}", admin_prefix())).into_response());
    }
    Ok(inertia::render("Admin/Login", props! {}).into_response())
}

pub async fn login(
    session: Session,
    input: ValidRequest<AdminLoginInput>,
) -> laravel::Result<Response> {
    let (input, request) = input.into_parts();
    let username = input.username.trim().to_string();
    let limit = Limit::per_minute(5);
    let rl_key = format!("admin-login:{}|{}", username.to_lowercase(), request.ip());

    rate_limit::check(&rl_key, limit).await??;

    let admin = Admin::first_where(Admin::username.eq(&username)).await?;
    let valid = match admin.as_ref() {
        Some(a) => hash::check(&input.password, &a.password).await,
        None => false,
    };

    if let (Some(admin), true) = (admin, valid) {
        rate_limit::clear(&rl_key).await?;
        session.regenerate()?;
        session.put("admin_id", admin.id);
        session.put("admin_username", &admin.username);
        return Ok(Redirect::to(format!("/{}", admin_prefix())).into_response());
    }

    rate_limit::hit(&rl_key, limit).await?;
    Ok(Redirect::back()
        .with("error", "Username atau password admin salah.")
        .into_response())
}

pub async fn logout(session: Session) -> laravel::Result<Redirect> {
    session.invalidate()?;
    Ok(Redirect::to(format!("/{}/login", admin_prefix())))
}

pub async fn render_login_page() -> Page {
    inertia::render("Admin/Login", props! {})
}
