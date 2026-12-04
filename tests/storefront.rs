use app::models::Product;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn home_and_koleksi_render(app: Application) {
    app.get("/").await.assert_ok();
    app.get("/koleksi").await.assert_ok();
}

#[laravel::test]
async fn cart_add_and_view_works(app: Application) {
    let product = create!(Product {
        name: "Test Rose Bouquet",
        category: "buket",
        description: "Fresh test roses",
        price: 250_000_i64,
        image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=800",
        status: "available",
    })
    .await
    .unwrap();

    let first = app.post(&format!("/cart/add/{}", product.id)).await;
    first.assert_redirect();

    let second = app
        .post(&format!("/cart/add/{}", product.id))
        .with_cookies_from(&first)
        .await;
    second.assert_redirect();

    let res = app.get("/cart").with_cookies_from(&second).await;
    res.assert_ok();
    let page = res.assert_inertia();
    assert_eq!(page.prop("cartCount").and_then(|v| v.as_i64()), Some(2));

    product.delete().await.unwrap();
}

#[laravel::test]
async fn protected_routes_redirect_guests(app: Application) {
    app.get("/profile").await.assert_redirect_to("/login");
    app.get("/fleure-portal-mgmt")
        .await
        .assert_redirect_to("/fleure-portal-mgmt/login");
    app.get("/fleure-portal-mgmt/login").await.assert_ok();
}
