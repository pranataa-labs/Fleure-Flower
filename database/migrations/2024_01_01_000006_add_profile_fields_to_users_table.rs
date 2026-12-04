use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("users", |table| {
            table.string("google_id").nullable();
            table.string("avatar").nullable();
            table.string("bio").length(150).nullable();
            table.timestamp("name_updated_at").nullable();
        })
        .await
}
