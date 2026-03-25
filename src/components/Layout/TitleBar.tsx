import { getCurrentWindow } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

export default function TitleBar() {
  const handleMinimize = () => appWindow.minimize();
  const handleMaximize = () => appWindow.toggleMaximize();
  const handleClose = () => appWindow.hide();

  return (
    <div
      data-tauri-drag-region
      className="h-8 bg-panel flex items-center justify-between px-3 select-none"
    >
      <div className="text-sm text-text-secondary" data-tauri-drag-region>
        CC Dashboard
      </div>
      <div className="flex gap-1">
        <button
          onClick={handleMinimize}
          className="w-8 h-6 flex items-center justify-center hover:bg-border rounded text-text-secondary hover:text-text-primary transition-colors"
        >
          <svg width="10" height="1" viewBox="0 0 10 1" fill="currentColor">
            <rect width="10" height="1" />
          </svg>
        </button>
        <button
          onClick={handleMaximize}
          className="w-8 h-6 flex items-center justify-center hover:bg-border rounded text-text-secondary hover:text-text-primary transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
            <rect x="0.5" y="0.5" width="9" height="9" rx="1" />
          </svg>
        </button>
        <button
          onClick={handleClose}
          className="w-8 h-6 flex items-center justify-center hover:bg-red-600 rounded text-text-secondary hover:text-white transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5">
            <line x1="1" y1="1" x2="9" y2="9" />
            <line x1="9" y1="1" x2="1" y2="9" />
          </svg>
        </button>
      </div>
    </div>
  );
}
