mod commands;
mod launcher;
mod tray;

pub use commands::*;
pub use launcher::*;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            commands::get_config,
            commands::save_config,
            commands::save_window_state,
            commands::set_auto_start,
            commands::get_auto_start,
            launcher::open_terminal,
            launcher::open_browser,
        ])
        .setup(|app| {
            tray::setup_tray(app)?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
