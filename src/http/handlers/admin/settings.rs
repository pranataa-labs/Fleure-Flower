use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Setting;

#[laravel::input]
#[validate(anyone)]
pub struct SettingInput {
    #[validate(required, max_length(100))]
    pub store_name: String,
    #[validate(required, max_length(20))]
    pub whatsapp: String,
    #[validate(required, max_length(100))]
    pub instagram: String,
    #[validate(max_length(500))]
    pub address: Option<String>,
    #[validate(max_length(2000))]
    pub maps_embed: Option<String>,
}

fn sanitize_google_maps_embed(raw: Option<&str>) -> Result<Option<String>, &'static str> {
    let Some(trimmed) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return Ok(None);
    };

    let candidate = if trimmed.starts_with("https://") {
        trimmed
    } else if let Some(rest) = trimmed.split("src=\"").nth(1) {
        rest.split('"').next().unwrap_or("")
    } else if let Some(rest) = trimmed.split("src='").nth(1) {
        rest.split('\'').next().unwrap_or("")
    } else {
        return Err("Embed Google Maps harus berupa URL atau iframe dari https://www.google.com/maps/embed.");
    };

    if !candidate.starts_with("https://www.google.com/maps/embed") {
        return Err("URL Maps hanya boleh berasal dari https://www.google.com/maps/embed.");
    }

    if candidate.chars().any(|c| matches!(c, '"' | '\'' | '<' | '>' | '\\') || c.is_whitespace()) {
        return Err("URL Maps mengandung karakter yang tidak diizinkan.");
    }

    Ok(Some(candidate.to_string()))
}

pub async fn index() -> laravel::Result<Page> {
    let setting = Setting::query().first().await?;
    Ok(inertia::render(
        "Admin/Settings",
        props! {
            setting => setting,
        },
    ))
}

pub async fn update_settings(Valid(input): Valid<SettingInput>) -> laravel::Result<Redirect> {
    let maps_embed = match sanitize_google_maps_embed(input.maps_embed.as_deref()) {
        Ok(url) => url,
        Err(msg) => return Ok(Redirect::back().with("error", msg)),
    };

    if let Some(mut setting) = Setting::query().first().await? {
        update!(setting {
            store_name: input.store_name.trim(),
            whatsapp: input.whatsapp.trim(),
            instagram: input.instagram.trim(),
            address: input.address,
            maps_embed: maps_embed,
        })
        .await?;
    } else {
        create!(Setting {
            store_name: input.store_name.trim(),
            whatsapp: input.whatsapp.trim(),
            instagram: input.instagram.trim(),
            address: input.address,
            maps_embed: maps_embed,
        })
        .await?;
    }

    Ok(Redirect::back().with("success", "Pengaturan toko berhasil disimpan."))
}
