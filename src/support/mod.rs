use serde::{Deserialize, Serialize};

use crate::models::{Order, OrderItem, Product, User};

pub fn admin_prefix() -> String {
    std::env::var("ADMIN_PREFIX")
        .ok()
        .filter(|v| !v.trim().is_empty())
        .unwrap_or_else(|| "fleure-portal-mgmt".to_string())
}

pub fn format_rupiah(amount: i64) -> String {
    let abs = amount.abs().to_string();
    let mut grouped = String::new();
    for (idx, ch) in abs.chars().rev().enumerate() {
        if idx > 0 && idx % 3 == 0 {
            grouped.push('.');
        }
        grouped.push(ch);
    }
    let formatted: String = grouped.chars().rev().collect();
    if amount < 0 {
        format!("Rp -{formatted}")
    } else {
        format!("Rp {formatted}")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct CartItem {
    pub id: u64,
    pub name: String,
    pub price: i64,
    pub image: String,
    pub image_url: String,
    pub category: String,
    pub qty: i32,
}

#[derive(Clone, Debug, Serialize)]
pub struct ProductDto {
    pub id: u64,
    pub name: String,
    pub category: String,
    pub category_label: String,
    pub description: String,
    pub price: i64,
    pub formatted_price: String,
    pub image: String,
    pub image_url: String,
    pub status: String,
}

impl From<&Product> for ProductDto {
    fn from(product: &Product) -> Self {
        Self {
            id: product.id,
            name: product.name.clone(),
            category: product.category.clone(),
            category_label: product.category_label().to_string(),
            description: product.description.clone(),
            price: product.price,
            formatted_price: format_rupiah(product.price),
            image: product.image.clone(),
            image_url: product.image_url(),
            status: product.status.clone(),
        }
    }
}

#[derive(Clone, Debug, Serialize)]
pub struct OrderItemDto {
    pub id: u64,
    pub order_id: u64,
    pub product_id: Option<u64>,
    pub product_name: String,
    pub price: i64,
    pub quantity: i32,
    pub subtotal: i64,
}

impl From<&OrderItem> for OrderItemDto {
    fn from(item: &OrderItem) -> Self {
        Self {
            id: item.id,
            order_id: item.order_id,
            product_id: item.product_id,
            product_name: item.product_name.clone(),
            price: item.price,
            quantity: item.quantity,
            subtotal: item.subtotal,
        }
    }
}

#[derive(Clone, Debug, Serialize)]
pub struct OrderDto {
    pub id: u64,
    pub order_code: String,
    pub customer_name: String,
    pub customer_phone: String,
    pub customer_email: Option<String>,
    pub shipping_address: String,
    pub city: String,
    pub total_amount: i64,
    pub formatted_total: String,
    pub status: String,
    pub status_label: String,
    pub snap_token: Option<String>,
    pub payment_type: Option<String>,
    pub transaction_id: Option<String>,
    pub notes: Option<String>,
    pub created_at: String,
    pub items: Vec<OrderItemDto>,
}

impl OrderDto {
    pub fn from_order(order: &Order, items: Vec<OrderItemDto>) -> Self {
        Self {
            id: order.id,
            order_code: order.order_code.clone(),
            customer_name: order.customer_name.clone(),
            customer_phone: order.customer_phone.clone(),
            customer_email: order.customer_email.clone(),
            shipping_address: order.shipping_address.clone(),
            city: order.city.clone(),
            total_amount: order.total_amount,
            formatted_total: format_rupiah(order.total_amount),
            status: order.status.clone(),
            status_label: order.status_label().to_string(),
            snap_token: order.snap_token.clone(),
            payment_type: order.payment_type.clone(),
            transaction_id: order.transaction_id.clone(),
            notes: order.notes.clone(),
            created_at: order.created_at.to_string(),
            items,
        }
    }
}

#[derive(Clone, Debug, Serialize)]
pub struct AuthUserDto {
    pub id: u64,
    pub name: String,
    pub email: String,
    pub avatar: Option<String>,
    pub bio: Option<String>,
    pub has_google: bool,
}

impl From<&User> for AuthUserDto {
    fn from(user: &User) -> Self {
        Self {
            id: user.id,
            name: user.name.clone(),
            email: user.email.clone(),
            avatar: user.avatar.clone(),
            bio: user.bio.clone(),
            has_google: user.google_id.is_some(),
        }
    }
}
