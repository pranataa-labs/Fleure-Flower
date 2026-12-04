use app::models::{Order, Product};
use laravel::model::create;
use laravel::testing::prelude::*;
use sha2::{Digest, Sha512};

fn app_with_midtrans_key() -> Application {
    app::testing::configure()
        .with_env("MIDTRANS_SERVER_KEY", "test-server-key-123")
        .create()
}

#[laravel::test]
async fn security_headers_are_present(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_header("x-frame-options", "SAMEORIGIN")
        .assert_header("x-content-type-options", "nosniff")
        .assert_header("referrer-policy", "strict-origin-when-cross-origin")
        .assert_header_present("permissions-policy");
}

#[laravel::test(app = app_with_midtrans_key)]
async fn midtrans_webhook_verifies_signature_and_amount(app: Application) {
    if let Some(stale) = Order::first_where(Order::order_code.eq("FF-SECTEST1"))
        .await
        .unwrap()
    {
        stale.delete().await.unwrap();
    }

    let order = create!(Order {
        order_code: "FF-SECTEST1",
        customer_name: "Budi",
        customer_phone: "08123456789",
        customer_email: None::<String>,
        shipping_address: "Jl. Malioboro 1",
        city: "Yogyakarta",
        total_amount: 350_000_i64,
        notes: None::<String>,
    })
    .await
    .unwrap();

    // Invalid signature must return 403
    app.post("/midtrans/callback")
        .json(json!({
            "order_id": "FF-SECTEST1",
            "transaction_status": "settlement",
            "status_code": "200",
            "gross_amount": "350000.00",
            "signature_key": "deadbeef",
            "payment_type": "qris",
            "transaction_id": "tx-bad"
        }))
        .await
        .assert_forbidden();

    // Valid signature + mismatched gross_amount must not mark paid
    let mut bad_amt_hasher = Sha512::new();
    bad_amt_hasher.update(b"FF-SECTEST12001000.00test-server-key-123");
    let bad_amt_sig = hex::encode(bad_amt_hasher.finalize());

    app.post("/midtrans/callback")
        .json(json!({
            "order_id": "FF-SECTEST1",
            "transaction_status": "settlement",
            "status_code": "200",
            "gross_amount": "1000.00",
            "signature_key": bad_amt_sig,
            "payment_type": "qris",
            "transaction_id": "tx-mismatch"
        }))
        .await
        .assert_ok();

    let still_pending = Order::query().find(order.id).await.unwrap().unwrap();
    assert_eq!(still_pending.status, "pending");

    // Valid signature + exact gross_amount marks paid
    let mut ok_hasher = Sha512::new();
    ok_hasher.update(b"FF-SECTEST1200350000.00test-server-key-123");
    let ok_sig = hex::encode(ok_hasher.finalize());

    app.post("/midtrans/callback")
        .json(json!({
            "order_id": "FF-SECTEST1",
            "transaction_status": "settlement",
            "status_code": "200",
            "gross_amount": "350000.00",
            "signature_key": ok_sig,
            "payment_type": "qris",
            "transaction_id": "tx-valid-1"
        }))
        .await
        .assert_ok();

    let paid = Order::query().find(order.id).await.unwrap().unwrap();
    assert_eq!(paid.status, "paid");

    paid.delete().await.unwrap();
}

#[laravel::test]
async fn order_success_blocks_unauthorized_access(app: Application) {
    let order = create!(Order {
        order_code: "FF-SECTEST2",
        customer_name: "Sari",
        customer_phone: "08123456780",
        customer_email: Some("sari@example.com".to_string()),
        shipping_address: "Jl. Kaliurang 10",
        city: "Yogyakarta",
        total_amount: 150_000_i64,
        notes: None::<String>,
    })
    .await
    .unwrap();

    // Random guest without session ownership gets 403
    app.get("/order/success/FF-SECTEST2")
        .await
        .assert_forbidden();

    // Buyer with order code in session gets 200
    app.get("/order/success/FF-SECTEST2")
        .with_session(json!({ "recent_order_codes": ["FF-SECTEST2"] }))
        .await
        .assert_ok();

    order.delete().await.unwrap();
}

#[laravel::test]
async fn checkout_rejects_sold_out_product_from_session(app: Application) {
    let product = create!(Product {
        name: "Sold Out Security Test",
        category: "buket",
        description: "Test",
        price: 200_000_i64,
        image: "/images/products/flowers-1.jpg",
        status: "sold_out",
    })
    .await
    .unwrap();

    app.post("/checkout")
        .with_session(json!({
            "cart": [{
                "id": product.id,
                "name": "Tampered",
                "price": 1,
                "image": "/images/products/flowers-1.jpg",
                "image_url": "/images/products/flowers-1.jpg",
                "category": "Buket",
                "qty": 1
            }]
        }))
        .form([
            ("customer_name", "Tester"),
            ("customer_phone", "08123456789"),
            ("shipping_address", "Jl. Sudirman 1"),
            ("city", "Yogyakarta"),
        ])
        .await
        .assert_redirect_to("/cart")
        .assert_session_present("error");

    product.delete().await.unwrap();
}

#[laravel::test]
async fn admin_login_is_rate_limited_after_five_failures(app: Application) {
    for _ in 0..5 {
        app.post("/fleure-portal-mgmt/login")
            .form([("username", "ratelimit_user"), ("password", "wrongpass")])
            .await
            .assert_redirect();
    }

    app.post("/fleure-portal-mgmt/login")
        .form([("username", "ratelimit_user"), ("password", "wrongpass")])
        .await
        .assert_too_many_requests();
}

#[laravel::test]
async fn admin_settings_rejects_xss_maps_embed(app: Application) {
    app.put("/fleure-portal-mgmt/settings")
        .with_session(json!({ "admin_id": 1, "admin_username": "admin" }))
        .form([
            ("store_name", "Fleure Flower"),
            ("whatsapp", "6281234567890"),
            ("instagram", "@fleure.flower"),
            ("maps_embed", "<script>alert(1)</script>"),
        ])
        .await
        .assert_redirect()
        .assert_session_present("error");
}
