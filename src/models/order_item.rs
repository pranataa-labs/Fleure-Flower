use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::{Order, Product};

#[model]
pub struct OrderItem {
    pub id: u64,
    pub order_id: u64,
    pub product_id: Option<u64>,
    pub product_name: String,
    pub price: i64,
    pub quantity: i32,
    pub subtotal: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub order: BelongsTo<Order>,
    #[belongs_to]
    pub product: BelongsTo<Option<Product>>,
}
