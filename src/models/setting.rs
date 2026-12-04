use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Setting {
    pub id: u64,
    #[default]
    pub store_name: String,
    #[default]
    pub whatsapp: String,
    #[default]
    pub instagram: String,
    pub address: Option<String>,
    pub maps_embed: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
