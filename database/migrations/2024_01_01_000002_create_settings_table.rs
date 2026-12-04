use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("settings", |table| {
            table.id();
            table.string("store_name").length(100).default("Fleure Flower");
            table.string("whatsapp").length(20).default("");
            table.string("instagram").length(100).default("");
            table.text("address").nullable();
            table.string("maps_embed").length(2000).nullable();
            table.timestamps();
        })
        .await
}
