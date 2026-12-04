use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::Product;
use crate::support::CartItem;

const MAX_CART_QTY: i32 = 99;

#[laravel::input]
#[validate(anyone)]
pub struct UpdateCartQty {
    pub qty: i32,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    let total: i64 = items.iter().map(|i| i.price * i64::from(i.qty)).sum();

    Ok(inertia::render(
        "Cart",
        props! {
            items => items,
            total => total,
        },
    ))
}

pub async fn add(product: Product, session: Session) -> laravel::Result<Redirect> {
    if !product.is_available() {
        return Ok(Redirect::back().with("error", "Produk ini sudah tidak tersedia."));
    }

    let mut items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    if let Some(existing) = items.iter_mut().find(|item| item.id == product.id) {
        existing.qty = (existing.qty + 1).min(MAX_CART_QTY);
        existing.price = product.price;
        existing.name = product.name.clone();
        existing.image = product.image.clone();
        existing.image_url = product.image_url();
        existing.category = product.category_label().to_string();
    } else {
        items.push(CartItem {
            id: product.id,
            name: product.name.clone(),
            price: product.price,
            image: product.image.clone(),
            image_url: product.image_url(),
            category: product.category_label().to_string(),
            qty: 1,
        });
    }

    session.put("cart", &items);
    Ok(Redirect::back())
}

pub async fn update(
    Params(id): Params<u64>,
    session: Session,
    Valid(input): Valid<UpdateCartQty>,
) -> laravel::Result<Redirect> {
    let mut items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    if input.qty <= 0 {
        items.retain(|item| item.id != id);
    } else if let Some(existing) = items.iter_mut().find(|item| item.id == id) {
        existing.qty = input.qty.min(MAX_CART_QTY);
    }
    session.put("cart", &items);
    Ok(Redirect::back())
}

pub async fn remove(Params(id): Params<u64>, session: Session) -> laravel::Result<Redirect> {
    let mut items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    items.retain(|item| item.id != id);
    session.put("cart", &items);
    Ok(Redirect::back().with("success", "Produk dihapus dari keranjang."))
}

pub async fn clear(session: Session) -> laravel::Result<Redirect> {
    session.forget("cart");
    Ok(Redirect::back().with("success", "Keranjang berhasil dikosongkan."))
}
