use laravel::config::Section as ConfigSection;
use laravel::db;
use laravel::http::StatusCode;
use laravel::http::client;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::str;
use laravel::validation::ValidRequest;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha512};

use crate::config::services::Midtrans;
use crate::http::handlers::cart;
use crate::models::{Order, OrderItem, Product, User};
use crate::support::{CartItem, OrderDto, OrderItemDto};

#[laravel::input]
#[validate(anyone)]
pub struct CheckoutInput {
    #[validate(required, max_length(100))]
    pub customer_name: String,
    #[validate(required, max_length(20))]
    pub customer_phone: String,
    #[validate(email, max_length(100))]
    pub customer_email: Option<String>,
    #[validate(required, max_length(500))]
    pub shipping_address: String,
    #[validate(required, max_length(100))]
    pub city: String,
    #[validate(max_length(500))]
    pub notes: Option<String>,
}

#[derive(Deserialize)]
struct MidtransSnapResponse {
    token: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct MidtransWebhook {
    pub order_id: String,
    pub transaction_status: String,
    pub status_code: String,
    pub gross_amount: String,
    pub signature_key: String,
    pub payment_type: Option<String>,
    pub transaction_id: Option<String>,
}

#[derive(Serialize)]
struct SnapItemDetail {
    id: String,
    price: i64,
    quantity: i32,
    name: String,
}

struct VerifiedLineItem {
    product_id: u64,
    name: String,
    price: i64,
    qty: i32,
}

fn midtrans_snap_api_url(is_production: bool) -> &'static str {
    if is_production {
        "https://app.midtrans.com/snap/v1/transactions"
    } else {
        "https://app.sandbox.midtrans.com/snap/v1/transactions"
    }
}

fn midtrans_snap_js_url(is_production: bool) -> &'static str {
    if is_production {
        "https://app.midtrans.com/snap/snap.js"
    } else {
        "https://app.sandbox.midtrans.com/snap/snap.js"
    }
}

fn constant_time_eq(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() {
        return false;
    }
    let mut diff = 0u8;
    for (&x, &y) in a.iter().zip(b.iter()) {
        diff |= x ^ y;
    }
    diff == 0
}

fn parse_midtrans_amount(raw: &str) -> Option<i64> {
    let whole = raw.trim().split('.').next()?;
    whole.parse::<i64>().ok()
}

pub async fn index(session: Session) -> laravel::Result<Response> {
    let items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    if items.is_empty() {
        return Ok(redirect!(cart::index)
            .with("error", "Keranjang Anda masih kosong.")
            .into_response());
    }

    let total: i64 = items.iter().map(|i| i.price * i64::from(i.qty)).sum();
    Ok(inertia::render(
        "Checkout",
        props! {
            items => items,
            total => total,
        },
    )
    .into_response())
}

pub async fn process(
    midtrans: ConfigSection<Midtrans>,
    session: Session,
    input: ValidRequest<CheckoutInput>,
) -> laravel::Result<Response> {
    let (input, request) = input.into_parts();
    let rl_key = format!("checkout:{}", request.ip());
    rate_limit::attempt(&rl_key, Limit::per_minute(10)).await??;

    let cart_items: Vec<CartItem> = session.get("cart").unwrap_or_default();
    if cart_items.is_empty() {
        return Ok(redirect!(cart::index).into_response());
    }

    // Re-verify prices and availability from DB rather than trusting session prices.
    let mut verified_items = Vec::with_capacity(cart_items.len());
    for item in &cart_items {
        if item.qty <= 0 || item.qty > 99 {
            return Ok(redirect!(cart::index)
                .with("error", "Jumlah item di keranjang tidak valid.")
                .into_response());
        }
        let Some(product) = Product::query().find(item.id).await? else {
            return Ok(redirect!(cart::index)
                .with("error", format!("Produk \"{}\" tidak lagi ditemukan.", item.name))
                .into_response());
        };
        if !product.is_available() || product.price <= 0 {
            return Ok(redirect!(cart::index)
                .with("error", format!("Produk \"{}\" sedang tidak tersedia.", product.name))
                .into_response());
        }
        verified_items.push(VerifiedLineItem {
            product_id: product.id,
            name: product.name,
            price: product.price,
            qty: item.qty,
        });
    }

    let total: i64 = verified_items
        .iter()
        .map(|i| i.price * i64::from(i.qty))
        .sum();
    let order_code = loop {
        let candidate = format!("FF-{}", str::random(8).to_uppercase());
        if !Order::query()
            .filter(Order::order_code.eq(&candidate))
            .exists()
            .await?
        {
            break candidate;
        }
    };

    let email = input
        .customer_email
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_string);
    let notes = input
        .notes
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_string);

    let customer_name = input.customer_name.trim().to_string();
    let customer_phone = input.customer_phone.trim().to_string();
    let shipping_address = input.shipping_address.trim().to_string();
    let city = input.city.trim().to_string();

    let (mut order, created_items) = db::transaction(async |_tx| {
        let order = create!(Order {
            order_code: &order_code,
            customer_name: &customer_name,
            customer_phone: &customer_phone,
            customer_email: email.clone(),
            shipping_address: &shipping_address,
            city: &city,
            total_amount: total,
            notes: notes.clone(),
        })
        .await?;

        let mut created_items = Vec::with_capacity(verified_items.len());
        for item in &verified_items {
            let subtotal = item.price * i64::from(item.qty);
            let row = create!(OrderItem {
                order_id: order.id,
                product_id: Some(item.product_id),
                product_name: &item.name,
                price: item.price,
                quantity: item.qty,
                subtotal: subtotal,
            })
            .await?;
            created_items.push(OrderItemDto::from(&row));
        }

        Ok::<_, laravel::Error>((order, created_items))
    })
    .await?;

    let server_key = midtrans.server_key.clone().unwrap_or_default();
    let client_key = midtrans.client_key.clone().unwrap_or_default();

    if server_key.trim().is_empty() {
        update!(order { status: "cancelled" }).await?;
        return Ok(redirect!(cart::index)
            .with(
                "error",
                "MIDTRANS_SERVER_KEY belum dikonfigurasi di file .env.",
            )
            .into_response());
    }

    let item_details: Vec<SnapItemDetail> = verified_items
        .iter()
        .map(|item| SnapItemDetail {
            id: item.product_id.to_string(),
            price: item.price,
            quantity: item.qty,
            name: item.name.chars().take(50).collect(),
        })
        .collect();

    let payload = serde_json::json!({
        "transaction_details": {
            "order_id": order.order_code,
            "gross_amount": total,
        },
        "customer_details": {
            "first_name": &customer_name,
            "phone": &customer_phone,
            "email": email.as_deref().unwrap_or("noemail@example.com"),
        },
        "item_details": item_details,
    });

    let snap_res = client::post(midtrans_snap_api_url(midtrans.is_production))
        .basic_auth(&server_key, "")
        .json(&payload)
        .await;

    let snap_token = match snap_res {
        Ok(res) if res.status().is_success() => match res.json::<MidtransSnapResponse>() {
            Ok(parsed) => parsed.token,
            Err(_) => {
                update!(order { status: "cancelled" }).await?;
                return Ok(redirect!(cart::index)
                    .with("error", "Respons dari server pembayaran tidak valid.")
                    .into_response());
            }
        },
        _ => {
            update!(order { status: "cancelled" }).await?;
            return Ok(redirect!(cart::index)
                .with(
                    "error",
                    "Terjadi gangguan pada server pembayaran, silakan coba beberapa saat lagi.",
                )
                .into_response());
        }
    };

    update!(order { snap_token: Some(snap_token.clone()) }).await?;
    session.forget("cart");

    let mut recent_orders: Vec<String> = session.get("recent_order_codes").unwrap_or_default();
    if !recent_orders.contains(&order.order_code) {
        recent_orders.push(order.order_code.clone());
    }
    session.put("recent_order_codes", &recent_orders);

    let order_dto = OrderDto::from_order(&order, created_items);
    Ok(inertia::render(
        "Payment",
        props! {
            order => order_dto,
            snapToken => snap_token,
            snapUrl => midtrans_snap_js_url(midtrans.is_production),
            clientKey => client_key,
        },
    )
    .into_response())
}

pub async fn callback(
    midtrans: ConfigSection<Midtrans>,
    request: Request,
) -> laravel::Result<Response> {
    let notif: MidtransWebhook = request.json()?;
    let server_key = midtrans.server_key.clone().unwrap_or_default();
    if server_key.trim().is_empty() {
        return Ok((
            StatusCode::SERVICE_UNAVAILABLE,
            Json(serde_json::json!({ "message": "Payment gateway not configured" })),
        )
            .into_response());
    }

    let raw = format!(
        "{}{}{}{}",
        notif.order_id, notif.status_code, notif.gross_amount, server_key
    );
    let mut hasher = Sha512::new();
    hasher.update(raw.as_bytes());
    let expected_sig = hex::encode(hasher.finalize());

    if !constant_time_eq(
        expected_sig.as_bytes(),
        notif.signature_key.trim().to_ascii_lowercase().as_bytes(),
    ) {
        return Ok((
            StatusCode::FORBIDDEN,
            Json(serde_json::json!({ "message": "Invalid signature" })),
        )
            .into_response());
    }

    let notif_amount = parse_midtrans_amount(&notif.gross_amount);
    let order_id = notif.order_id.clone();
    let transaction_status = notif.transaction_status.clone();
    let payment_type = notif.payment_type.clone();
    let transaction_id = notif.transaction_id.clone();

    db::transaction_with_attempts(3, async move |_tx| {
        let Some(mut order) = Order::first_where(Order::order_code.eq(&order_id)).await? else {
            return Ok(());
        };

        let already_final = matches!(
            order.status.as_str(),
            "paid" | "processing" | "shipped" | "completed"
        );
        if already_final {
            return Ok(());
        }

        if notif_amount != Some(order.total_amount) {
            return Ok(());
        }

        match transaction_status.as_str() {
            "capture" | "settlement" => {
                update!(order {
                    status: "paid",
                    payment_type: payment_type.clone(),
                    transaction_id: transaction_id.clone(),
                })
                .await?;
            }
            "cancel" | "deny" | "expire" => {
                update!(order { status: "cancelled" }).await?;
            }
            _ => {}
        }

        Ok::<_, laravel::Error>(())
    })
    .await?;

    Ok(Json(serde_json::json!({ "status": "ok" })).into_response())
}

pub async fn success(Params(code): Params<String>, request: Request) -> laravel::Result<Page> {
    let order = Order::first_where(Order::order_code.eq(&code))
        .await?
        .or_abort(404)?;

    let session = request.session().ok();
    let in_session = session
        .and_then(|s| s.get::<Vec<String>>("recent_order_codes"))
        .map(|codes| codes.contains(&order.order_code))
        .unwrap_or(false);
    let is_admin = session
        .and_then(|s| s.get::<u64>("admin_id"))
        .is_some();
    let matches_user = match request.user::<User>().await.ok().flatten() {
        Some(user) => order.customer_email.as_deref() == Some(user.email.as_str()),
        None => false,
    };

    if !in_session && !is_admin && !matches_user {
        return Err(laravel::abort(403));
    }

    let items: Vec<OrderItemDto> = OrderItem::query()
        .filter(OrderItem::order_id.eq(order.id))
        .get()
        .await?
        .iter()
        .map(OrderItemDto::from)
        .collect();

    Ok(inertia::render(
        "OrderSuccess",
        props! {
            order => OrderDto::from_order(&order, items),
        },
    ))
}
