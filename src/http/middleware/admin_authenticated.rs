use laravel::http::{Next, middleware};
use laravel::prelude::*;

use crate::support::admin_prefix;

#[middleware]
pub async fn admin_authenticated(request: Request, next: Next) -> Response {
    let is_admin = request
        .session()
        .ok()
        .and_then(|s| s.get::<u64>("admin_id"))
        .is_some();

    if !is_admin {
        let login_path = format!("/{}/login", admin_prefix());
        return Redirect::to(login_path).into_response();
    }

    next.run(request).await
}
