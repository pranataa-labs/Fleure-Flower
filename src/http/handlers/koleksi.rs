use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{Product, Setting};
use crate::support::ProductDto;

#[laravel::query]
pub struct KoleksiFilter {
    pub filter: Option<String>,
}

pub async fn index(Query(query): Query<KoleksiFilter>) -> laravel::Result<Page> {
    let settings = Setting::query().first().await?;
    let products: Vec<ProductDto> = Product::query()
        .filter(Product::status.eq("available"))
        .order_by(Product::created_at.desc())
        .get()
        .await?
        .iter()
        .map(ProductDto::from)
        .collect();

    Ok(inertia::render(
        "Koleksi",
        props! {
            settings => settings,
            products => products,
            initialFilter => query.filter.unwrap_or_else(|| "all".to_string()),
        },
    ))
}
