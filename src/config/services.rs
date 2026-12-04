use laravel::config::Section;

#[derive(Debug, Clone, Section)]
pub struct Sentry {
    #[env("SENTRY_DSN")]
    pub dsn: Option<String>,
}

#[derive(Debug, Clone, Section)]
pub struct Midtrans {
    #[env("MIDTRANS_SERVER_KEY")]
    pub server_key: Option<String>,
    #[env("MIDTRANS_CLIENT_KEY")]
    pub client_key: Option<String>,
    #[env("MIDTRANS_IS_PRODUCTION", default = false)]
    pub is_production: bool,
}
