use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::OrderItem;

#[model]
pub struct Order {
    pub id: u64,
    pub order_code: String,
    pub customer_name: String,
    pub customer_phone: String,
    pub customer_email: Option<String>,
    pub shipping_address: String,
    pub city: String,
    pub total_amount: i64,
    #[default]
    pub status: String,
    pub snap_token: Option<String>,
    pub payment_type: Option<String>,
    pub transaction_id: Option<String>,
    pub notes: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub items: HasMany<OrderItem>,
}

impl Order {
    pub fn status_label(&self) -> &'static str {
        match self.status.as_str() {
            "pending" => "Menunggu Pembayaran",
            "paid" => "Sudah Dibayar",
            "processing" => "Sedang Diproses",
            "shipped" => "Sedang Dikirim",
            "completed" => "Selesai",
            "cancelled" => "Dibatalkan",
            _ => "Menunggu",
        }
    }
}
