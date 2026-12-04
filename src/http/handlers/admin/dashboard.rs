use laravel::inertia::{self, Page, props};

use crate::models::{Order, OrderItem, Product};
use crate::support::{OrderDto, OrderItemDto};

pub async fn index() -> laravel::Result<Page> {
    let total_products = Product::query().count().await?;
    let orders = Order::query()
        .order_by(Order::created_at.desc())
        .get()
        .await?;

    let total_orders = orders.len();
    let pending_orders = orders.iter().filter(|o| o.status == "pending").count();
    let total_revenue: i64 = orders
        .iter()
        .filter(|o| matches!(o.status.as_str(), "paid" | "processing" | "shipped" | "completed"))
        .map(|o| o.total_amount)
        .sum();

    let mut recent_orders = Vec::new();
    for order in orders.iter().take(5) {
        let items: Vec<OrderItemDto> = OrderItem::query()
            .filter(OrderItem::order_id.eq(order.id))
            .get()
            .await?
            .iter()
            .map(OrderItemDto::from)
            .collect();
        recent_orders.push(OrderDto::from_order(order, items));
    }

    Ok(inertia::render(
        "Admin/Dashboard",
        props! {
            stats => props! {
                totalProducts => total_products,
                totalOrders => total_orders,
                pendingOrders => pending_orders,
                totalRevenue => total_revenue,
            },
            recentOrders => recent_orders,
        },
    ))
}
