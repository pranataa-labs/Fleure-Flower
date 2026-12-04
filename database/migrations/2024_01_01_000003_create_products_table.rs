use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("products", |table| {
            table.id();
            table.string("name").length(100);
            table.enumeration("category", ["buket", "fresh_flower", "amplop"]);
            table.text("description");
            table.big_integer("price");
            table.string("image");
            table.enumeration("status", ["available", "sold_out"]).default("available");
            table.timestamps();

            table.index(["status", "category"]);
        })
        .await
}
