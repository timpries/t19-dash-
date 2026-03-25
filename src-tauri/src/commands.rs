use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Serialize, Deserialize)]
pub struct Config {
    pub appearance: Appearance,
    pub behavior: Behavior,
    pub window_state: WindowState,
    pub browser: Browser,
    pub widgets: Vec<WidgetConfig>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Appearance {
    pub theme: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Behavior {
    pub auto_start: bool,
    pub minimize_to_tray: bool,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct WindowState {
    pub width: u32,
    pub height: u32,
    pub x: Option<i32>,
    pub y: Option<i32>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Browser {
    pub default_url: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct WidgetConfig {
    pub id: String,
    pub enabled: bool,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
impl Default for Config {
    fn default() -> Self {
        Self {
            appearance: Appearance {
                theme: "dark".to_string(),
            },
            behavior: Behavior {
                auto_start: false,
                minimize_to_tray: true,
            },
            window_state: WindowState {
                width: 1400,
                height: 900,
                x: None,
                y: None,
            },
            browser: Browser {
                default_url: "https://calendar.google.com".to_string(),
            },
            widgets: vec![
                WidgetConfig { id: "calendar".to_string(), enabled: true },
                WidgetConfig { id: "todo".to_string(), enabled: false },
                WidgetConfig { id: "system".to_string(), enabled: false },
                WidgetConfig { id: "crypto".to_string(), enabled: false },
                WidgetConfig { id: "news".to_string(), enabled: false },
            ],
        }
    }
}

fn get_config_path() -> PathBuf {
    dirs::home_dir()
        .unwrap_or_else(|| PathBuf::from("."))
        .join(".cc-dashboard")
        .join("config.json")
}

#[tauri::command]
pub fn get_config() -> Result<Config, String> {
    let path = get_config_path();
    if path.exists() {
        let content = fs::read_to_string(&path).map_err(|e| e.to_string())?;
        serde_json::from_str(&content).map_err(|e| e.to_string())
    } else {
        Ok(Config::default())
    }
}

#[tauri::command]
pub fn save_config(config: Config) -> Result<(), String> {
    let path = get_config_path();
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    let content = serde_json::to_string_pretty(&config).map_err(|e| e.to_string())?;
    fs::write(&path, content).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn save_window_state(state: WindowState) -> Result<(), String> {
    let mut config = get_config().map_err(|e| e.to_string())?;
    config.window_state = state;
    save_config(config)
}

#[tauri::command]
pub fn set_auto_start(enabled: bool) -> Result<(), String> {
    let key = "cc-dashboard";
    let exe_path = std::env::current_exe()
        .map_err(|e| e.to_string())?
        .to_string_lossy()
        .to_string();

    let hkcu = winreg::Hkcu;
    let path = r"Software\Microsoft\Windows\CurrentVersion\Run";

    let reg = winreg::RegKey::predef(hkcu)
        .open_subkey_with_flags(path, winreg::KEY_WRITE)
        .map_err(|e| e.to_string())?;

    if enabled {
        reg.set_value(key, &exe_path)
            .map_err(|e| e.to_string())?;
    } else {
        let _ = reg.delete_value(key);
    }
    Ok(())
}

#[tauri::command]
pub fn get_auto_start() -> Result<bool, String> {
    let key = "cc-dashboard";
    let hkcu = winreg::Hkcu;
    let path = r"Software\Microsoft\Windows\CurrentVersion\Run";

    let reg = winreg::RegKey::predef(hkcu)
        .open_subkey(path)
        .map_err(|e| e.to_string())?;

    match reg.get_value::<String, _>(key) {
        Ok(_) => Ok(true),
        Err(_) => Ok(false),
    }
}
