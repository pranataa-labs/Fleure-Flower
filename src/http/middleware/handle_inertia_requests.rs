use laravel::inertia::{self, Props, props};
use laravel::prelude::*;

use crate::models::{Setting, User};
use crate::support::{AuthUserDto, CartItem, admin_prefix};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let settings = Setting::query().first().await.ok().flatten();
        let session = request.session().ok();
        let cart_count: i32 = session
            .and_then(|s| s.get::<Vec<CartItem>>("cart"))
            .map(|items| items.iter().map(|i| i.qty.max(0)).sum())
            .unwrap_or(0);

        let user = request
            .user::<User>()
            .await
            .ok()
            .flatten()
            .map(|u| AuthUserDto::from(&u));

        let admin_username = session.and_then(|s| s.get::<String>("admin_username"));
        let success = session.and_then(|s| s.get::<String>("success"));
        let error = session.and_then(|s| s.get::<String>("error"));
        let status = session.and_then(|s| s.get::<String>("status"));

        Ok(props! {
            name => laravel::config().app.name.clone(),
            settings => settings,
            cartCount => cart_count,
            auth => props! {
                user => user,
            },
            admin => props! {
                username => admin_username,
                prefix => admin_prefix(),
            },
            flash => props! {
                success => success,
                error => error,
            },
            status => status,
        })
    }

    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}
