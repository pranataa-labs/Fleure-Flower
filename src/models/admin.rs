use laravel::hash::PasswordHash;
use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Admin {
    pub id: u64,
    pub username: String,
    #[serde(skip)]
    pub password: PasswordHash,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
