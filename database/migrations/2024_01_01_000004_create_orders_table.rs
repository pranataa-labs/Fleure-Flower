use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("orders", |table| {
            table.id();
            table.string("order_code").length(20).unique();
            table.string("customer_name");
            table.string("customer_phone").length(20);
            table.string("customer_email").length(100).nullable();
            table.text("shipping_address");
            table.string("city").length(100);
            table.big_integer("total_amount");
            table
                .enumeration(
                    "status",
                    ["pending", "paid", "processing", "shipped", "completed", "cancelled"],
                )
                .default("pending");
            table.string("snap_token").nullable();
            table.string("payment_type").length(50).nullable();
            table.string("transaction_id").nullable();
            table.text("notes").nullable();
            table.timestamps();

            table.index(["status", "created_at"]);
        })
        .await
}
