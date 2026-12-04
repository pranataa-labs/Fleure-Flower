use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::{Order, OrderItem};
use crate::support::{OrderDto, OrderItemDto};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum OrderStatus {
    Pending,
    Paid,
    Processing,
    Shipped,
    Completed,
    Cancelled,
}

impl OrderStatus {
    fn as_str(self) -> &'static str {
        match self {
            Self::Pending => "pending",
            Self::Paid => "paid",
            Self::Processing => "processing",
            Self::Shipped => "shipped",
            Self::Completed => "completed",
            Self::Cancelled => "cancelled",
        }
    }
}

#[laravel::input]
#[validate(anyone)]
pub struct UpdateOrderStatus {
    pub status: OrderStatus,
}

pub async fn index() -> laravel::Result<Page> {
    let orders = Order::query()
        .order_by(Order::created_at.desc())
        .get()
        .await?;

    let order_dtos: Vec<OrderDto> = orders
        .iter()
        .map(|o| OrderDto::from_order(o, Vec::new()))
        .collect();

    Ok(inertia::render(
        "Admin/Orders/Index",
        props! {
            orders => order_dtos,
        },
    ))
}

pub async fn show(order: Order) -> laravel::Result<Page> {
    let items: Vec<OrderItemDto> = OrderItem::query()
        .filter(OrderItem::order_id.eq(order.id))
        .get()
        .await?
        .iter()
        .map(OrderItemDto::from)
        .collect();

    Ok(inertia::render(
        "Admin/Orders/Show",
        props! {
            order => OrderDto::from_order(&order, items),
        },
    ))
}

pub async fn update_status(
    mut order: Order,
    Valid(input): Valid<UpdateOrderStatus>,
) -> laravel::Result<Redirect> {
    update!(order {
        status: input.status.as_str(),
    })
    .await?;

    Ok(Redirect::back().with("success", "Status pesanan diperbarui."))
}
