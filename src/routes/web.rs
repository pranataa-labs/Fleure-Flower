use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{admin, auth, cart, checkout, home, koleksi, profile};
use crate::http::middleware::admin_authenticated;
use crate::support::admin_prefix;

pub fn routes(route: &mut Router) {
    // Public Storefront
    route.get("/", home::index);
    route.get("/koleksi", koleksi::index);

    // Guest Auth & Google OAuth
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
        route.get("/auth/google", auth::google_redirect);
        route.get("/auth/google/callback", auth::google_callback);
    });

    // Authenticated Customer
    route.middleware(Authenticate).group(|route| {
        route.post("/logout", auth::logout);
        route.get("/profile", profile::index);
        route.post("/profile", profile::update);
    });

    // Cart
    route.get("/cart", cart::index);
    route.post("/cart/add/{product}", cart::add);
    route.patch("/cart/update/{id}", cart::update);
    route.delete("/cart/remove/{id}", cart::remove);
    route.delete("/cart/clear", cart::clear);

    // Checkout & Midtrans
    route.get("/checkout", checkout::index);
    route.post("/checkout", checkout::process);
    route
        .post("/midtrans/callback", checkout::callback)
        .without_middleware::<PreventRequestForgery>();
    route.get("/order/success/{code}", checkout::success);

    // Admin Portal (Obfuscated Route Prefix via ADMIN_PREFIX)
    let prefix = admin_prefix();
    route.get(&format!("/{prefix}/login"), admin::auth::show_login);
    route.post(&format!("/{prefix}/login"), admin::auth::login);
    route.post(&format!("/{prefix}/logout"), admin::auth::logout);

    route.middleware(admin_authenticated).group(|route| {
        route.get(&format!("/{prefix}"), admin::dashboard::index);
        route.get(&format!("/{prefix}/products"), admin::products::index);
        route.get(
            &format!("/{prefix}/products/create"),
            admin::products::create_form,
        );
        route.post(&format!("/{prefix}/products"), admin::products::store);
        route.get(
            &format!("/{prefix}/products/{{product}}/edit"),
            admin::products::edit,
        );
        route.put(
            &format!("/{prefix}/products/{{product}}"),
            admin::products::update_product,
        );
        route.delete(
            &format!("/{prefix}/products/{{product}}"),
            admin::products::destroy,
        );
        route.get(&format!("/{prefix}/orders"), admin::orders::index);
        route.get(&format!("/{prefix}/orders/{{order}}"), admin::orders::show);
        route.patch(
            &format!("/{prefix}/orders/{{order}}/status"),
            admin::orders::update_status,
        );
        route.get(&format!("/{prefix}/settings"), admin::settings::index);
        route.put(
            &format!("/{prefix}/settings"),
            admin::settings::update_settings,
        );
    });

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
