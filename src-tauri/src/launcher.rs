#[tauri::command]
pub async fn open_terminal() -> Result<(), String> {
    let result = std::process::Command::new("wt").spawn();

    match result {
        Ok(_) => Ok(()),
        Err(_) => {
            std::process::Command::new("cmd")
                .args(["/C", "start", "cmd"])
                .spawn()
                .map(|_| ())
                .map_err(|e| e.to_string())
        }
    }
}

#[tauri::command]
pub async fn open_browser(url: String) -> Result<(), String> {
    open::that(&url).map_err(|e| e.to_string())
}
