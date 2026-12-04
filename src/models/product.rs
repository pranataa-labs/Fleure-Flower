use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::OrderItem;

#[model]
pub struct Product {
    pub id: u64,
    pub name: String,
    pub category: String,
    pub description: String,
    pub price: i64,
    pub image: String,
    #[default]
    pub status: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub order_items: HasMany<OrderItem>,
}

impl Product {
    pub fn category_label(&self) -> &'static str {
        match self.category.as_str() {
            "buket" => "Buket",
            "fresh_flower" => "Fresh Flower",
            "amplop" => "Amplop & Kartu",
            _ => "Koleksi",
        }
    }

    pub fn image_url(&self) -> String {
        if self.image.starts_with("http") || self.image.starts_with('/') {
            self.image.clone()
        } else {
            format!("/storage/products/{}", self.image)
        }
    }

    pub fn is_available(&self) -> bool {
        self.status == "available"
    }
}
