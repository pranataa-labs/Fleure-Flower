use laravel::inertia::{self, Page, props};

use crate::models::{Product, Setting};
use crate::support::ProductDto;

pub async fn index() -> laravel::Result<Page> {
    let settings = Setting::query().first().await?;
    let available = Product::query()
        .filter(Product::status.eq("available"))
        .order_by(Product::created_at.desc())
        .get()
        .await?;

    let new_products: Vec<ProductDto> = available.iter().take(4).map(ProductDto::from).collect();
    let featured_products: Vec<ProductDto> = available
        .iter()
        .rev()
        .take(4)
        .map(ProductDto::from)
        .collect();

    Ok(inertia::render(
        "Home",
        props! {
            settings => settings,
            newProducts => new_products,
            featuredProducts => featured_products,
        },
    ))
}
