use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::Product;
use crate::support::{ProductDto, admin_prefix};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum ProductCategory {
    Buket,
    FreshFlower,
    Amplop,
}

impl ProductCategory {
    fn as_str(self) -> &'static str {
        match self {
            Self::Buket => "buket",
            Self::FreshFlower => "fresh_flower",
            Self::Amplop => "amplop",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum ProductStatus {
    Available,
    SoldOut,
}

impl ProductStatus {
    fn as_str(self) -> &'static str {
        match self {
            Self::Available => "available",
            Self::SoldOut => "sold_out",
        }
    }
}

#[laravel::input]
#[validate(anyone)]
pub struct ProductInput {
    #[validate(required, max_length(100))]
    pub name: String,
    pub category: ProductCategory,
    #[validate(required, max_length(2000))]
    pub description: String,
    pub price: i64,
    #[validate(required, max_length(500))]
    pub image: String,
    pub status: ProductStatus,
}

fn is_valid_image_ref(image: &str) -> bool {
    let trimmed = image.trim();
    if trimmed.is_empty() || trimmed.chars().any(char::is_whitespace) {
        return false;
    }
    trimmed.starts_with("https://")
        || trimmed.starts_with("http://")
        || trimmed.starts_with("/images/")
}

pub async fn index() -> laravel::Result<Page> {
    let products: Vec<ProductDto> = Product::query()
        .order_by(Product::created_at.desc())
        .get()
        .await?
        .iter()
        .map(ProductDto::from)
        .collect();

    Ok(inertia::render(
        "Admin/Products/Index",
        props! {
            products => products,
        },
    ))
}

pub async fn create_form() -> Page {
    inertia::render("Admin/Products/Form", props! {})
}

pub async fn store(Valid(input): Valid<ProductInput>) -> laravel::Result<Redirect> {
    if input.price <= 0 {
        return Ok(Redirect::back().with("error", "Harga produk harus lebih dari 0."));
    }
    if !is_valid_image_ref(&input.image) {
        return Ok(Redirect::back().with(
            "error",
            "URL gambar harus diawali https://, http://, atau /images/.",
        ));
    }

    create!(Product {
        name: input.name.trim(),
        category: input.category.as_str(),
        description: input.description.trim(),
        price: input.price,
        image: input.image.trim(),
        status: input.status.as_str(),
    })
    .await?;

    Ok(Redirect::to(format!("/{}/products", admin_prefix()))
        .with("success", "Produk berhasil ditambahkan."))
}

pub async fn edit(product: Product) -> Page {
    inertia::render(
        "Admin/Products/Form",
        props! {
            product => ProductDto::from(&product),
        },
    )
}

pub async fn update_product(
    mut product: Product,
    Valid(input): Valid<ProductInput>,
) -> laravel::Result<Redirect> {
    if input.price <= 0 {
        return Ok(Redirect::back().with("error", "Harga produk harus lebih dari 0."));
    }
    if !is_valid_image_ref(&input.image) {
        return Ok(Redirect::back().with(
            "error",
            "URL gambar harus diawali https://, http://, atau /images/.",
        ));
    }

    update!(product {
        name: input.name.trim(),
        category: input.category.as_str(),
        description: input.description.trim(),
        price: input.price,
        image: input.image.trim(),
        status: input.status.as_str(),
    })
    .await?;

    Ok(Redirect::to(format!("/{}/products", admin_prefix()))
        .with("success", "Produk berhasil diperbarui."))
}

pub async fn destroy(product: Product) -> laravel::Result<Redirect> {
    product.delete().await?;
    Ok(Redirect::back().with("success", "Produk berhasil dihapus."))
}
