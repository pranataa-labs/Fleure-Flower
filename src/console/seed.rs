use laravel::console::{Console, command};
use laravel::model::create;

use crate::models::{Admin, Product, Setting};

/// Seed initial admin, store settings, and sample products for Fleure Flower.
#[command("db:seed")]
async fn seed(console: &mut Console) -> laravel::Result<()> {
    if !Admin::query()
        .filter(Admin::username.eq("admin"))
        .exists()
        .await?
    {
        create!(Admin {
            username: "admin",
            password: "admin123",
        })
        .await?;
        console.info("Seeded default admin account.");
    }

    if Setting::query().first().await?.is_none() {
        create!(Setting {
            store_name: "Fleure Flower",
            whatsapp: "6281234567890",
            instagram: "@fleure.flower",
            address: "Jl. Mawar Indah No. 123, Yogyakarta",
            maps_embed: r#"<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17893.25846237197!2d110.31692326068877!3d-7.747202083637462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59db7be5b001%3A0x1c68e90a1a6658b2!2sAlifia%20florist!5e1!3m2!1sid!2sid!4v1789251980723!5m2!1sid!2sid" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>"#,
        })
        .await?;
        console.info("Seeded default store settings.");
    }

    let dummy_products = [
        (
            "Sweet Peony Elegance",
            "buket",
            "Buket peony pink cerah yang dirangkai elegan, sempurna untuk hari spesial atau sekadar kejutan manis.",
            350_000_i64,
            "/images/products/flowers-1.jpg",
        ),
        (
            "Sunburst Daisy Mix",
            "buket",
            "Paduan daisy dan bunga liar kuning-oranye cerah, memancarkan keceriaan dan energi positif.",
            275_000_i64,
            "/images/products/flowers-2.jpg",
        ),
        (
            "Classic White Roses",
            "fresh_flower",
            "Mawar putih premium segar yang melambangkan kemurnian dan ketulusan, cocok untuk dekorasi rumah minimalis.",
            400_000_i64,
            "/images/products/flowers-3.jpg",
        ),
        (
            "Spring Blossom Box",
            "buket",
            "Bunga-bunga musim semi berwarna pastel cerah yang dirangkai dalam kotak premium elegan.",
            450_000_i64,
            "/images/products/flowers-4.jpg",
        ),
        (
            "Vibrant Tulip Bouquet",
            "buket",
            "Tulip segar dengan warna-warni cerah yang memukau, diimpor langsung dari Belanda.",
            320_000_i64,
            "/images/products/flowers-5.jpg",
        ),
        (
            "Kartu Ucapan Gold Foil",
            "amplop",
            "Kartu ucapan kosong dengan tulisan gold foil yang mewah dan amplop berbahan tebal.",
            25_000_i64,
            "/images/products/giftcard-1.jpg",
        ),
        (
            "Lavender Dream Bundle",
            "fresh_flower",
            "Ikatan bunga lavender kering yang harum dan menenangkan, cocok untuk diletakkan di vas sudut ruangan.",
            150_000_i64,
            "/images/products/flowers-6.jpg",
        ),
        (
            "Romantic Red Roses",
            "buket",
            "Buket mawar merah klasik yang dirangkai mewah dengan kertas wrapping hitam eksklusif.",
            425_000_i64,
            "/images/products/flowers-7.jpg",
        ),
    ];

    let mut seeded = 0;
    for (name, category, description, price, image) in dummy_products {
        if !Product::query()
            .filter(Product::name.eq(name))
            .exists()
            .await?
        {
            create!(Product {
                name,
                category,
                description,
                price,
                image,
                status: "available",
            })
            .await?;
            seeded += 1;
        }
    }

    if seeded > 0 {
        console.info(&format!("Seeded {seeded} products."));
    } else {
        console.line("Database already seeded.");
    }

    Ok(())
}
