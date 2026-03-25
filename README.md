# CC Dashboard

A unified workspace dashboard for developers with 2x2 grid layout, terminal/browser launchers, and widget framework.

## Features

- **2x2 Grid Layout** - Terminal 1, Browser, Terminal 2, Widgets
- **Dark Theme** - Developer-friendly dark mode
- **System Tray** - Minimize to tray, quick access menu
- **Terminal Quick Launcher** - Open Windows Terminal with one click
- **Browser WebView** - Embedded browser panel
- **Widget Framework** - Configurable widgets (Calendar, Todo, System Monitor, etc.)
- **Auto-Start Option** - Start with Windows

## Setup

```bash
# Install dependencies
npm install

# Run in development
npm run tauri dev

# Build for production
npm run tauri build
```

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite + TailwindCSS
- **Desktop:** Tauri 2 (Rust)
- **Platform:** Windows (macOS support planned)

## Project Structure

```
cc-dashboard/
├── src/                      # React frontend
│   ├── components/
│   │   ├── Layout/          # TitleBar, Grid, Panel
│   │   ├── Launchers/       # TerminalLauncher, BrowserLauncher
│   │   ├── Browser/          # WebViewPanel
│   │   └── Dashboard/        # WidgetGrid, WidgetCard, SettingsPanel
│   ├── contexts/             # DashboardContext
│   └── types/               # TypeScript interfaces
├── src-tauri/               # Rust backend
│   └── src/
│       ├── main.rs
│       ├── lib.rs
│       ├── commands.rs      # Config, auto-start commands
│       ├── launcher.rs      # Terminal/Browser spawning
│       └── tray.rs          # System tray
└── package.json
```

## Configuration

Config is stored in `~/.cc-dashboard/config.json`:

```json
{
  "appearance": { "theme": "dark" },
  "behavior": { "autoStart": false, "minimizeToTray": true },
  "windowState": { "width": 1400, "height": 900, "x": null, "y": null },
  "browser": { "defaultUrl": "https://calendar.google.com" },
  "widgets": [
    { "id": "calendar", "enabled": true },
    { "id": "todo", "enabled": false }
  ]
}
```
