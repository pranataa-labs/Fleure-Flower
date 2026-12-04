use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::models::{Order, OrderItem, User};
use crate::support::{AuthUserDto, OrderDto, OrderItemDto};

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateProfile {
    #[validate(required, max_length(100))]
    pub name: String,
    #[validate(max_length(150))]
    pub bio: Option<String>,
}

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let orders = Order::query()
        .filter(Order::customer_email.eq(&user.email))
        .order_by(Order::created_at.desc())
        .get()
        .await?;

    let mut order_dtos = Vec::with_capacity(orders.len());
    for order in &orders {
        let items: Vec<OrderItemDto> = OrderItem::query()
            .filter(OrderItem::order_id.eq(order.id))
            .get()
            .await?
            .iter()
            .map(OrderItemDto::from)
            .collect();
        order_dtos.push(OrderDto::from_order(order, items));
    }

    Ok(inertia::render(
        "Profile",
        props! {
            user => AuthUserDto::from(&user),
            orders => order_dtos,
        },
    ))
}

pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(input): Valid<UpdateProfile>,
) -> laravel::Result<Redirect> {
    let bio = input
        .bio
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());

    update!(user {
        name: input.name.trim().to_string(),
        bio: bio,
        name_updated_at: Some(laravel::now()),
    })
    .await?;

    Ok(Redirect::back().with("success", "Profil berhasil diperbarui."))
}
