import { useState } from 'react';
import { invoke } from '@tauri-apps/api/core';

export default function BrowserLauncher() {
  const [url, setUrl] = useState('https://google.com');

  const handleOpen = async () => {
    try {
      await invoke('open_browser', { url });
    } catch (error) {
      console.error('Failed to open browser:', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-4">
      <div className="text-center">
        <h3 className="text-lg font-medium text-text-primary mb-2">
          Browser Launcher
        </h3>
        <p className="text-sm text-text-secondary mb-4">
          Open URL in default browser
        </p>
      </div>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL..."
        className="w-full max-w-xs px-3 py-2 bg-background border border-border rounded text-text-primary text-sm focus:outline-none focus:border-accent"
      />
      <button
        onClick={handleOpen}
        className="px-6 py-3 bg-accent hover:bg-accent/80 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        Open Browser
      </button>
    </div>
  );
}
