import { useState } from 'react';
import { useDashboard } from '../../contexts/DashboardContext';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { state, saveConfig } = useDashboard();
  const [browserUrl, setBrowserUrl] = useState(state.config?.browser.defaultUrl || '');

  if (!isOpen) return null;

  const handleSaveBrowserUrl = async () => {
    if (!state.config) return;
    await saveConfig({
      ...state.config,
      browser: { defaultUrl: browserUrl },
    });
  };

  return (
    <div className="absolute inset-0 bg-background/95 flex items-center justify-center z-50">
      <div className="bg-panel border border-border rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-medium text-text-primary">Settings</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-border rounded transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Browser Default URL
            </label>
            <input
              type="text"
              value={browserUrl}
              onChange={(e) => setBrowserUrl(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded text-text-primary text-sm focus:outline-none focus:border-accent"
            />
            <button
              onClick={handleSaveBrowserUrl}
              className="mt-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
