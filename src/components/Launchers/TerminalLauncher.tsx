import { invoke } from '@tauri-apps/api/core';

interface TerminalLauncherProps {
  terminalNumber: number;
}

export default function TerminalLauncher({ terminalNumber }: TerminalLauncherProps) {
  const handleOpen = async () => {
    try {
      await invoke('open_terminal');
    } catch (error) {
      console.error('Failed to open terminal:', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-4">
      <div className="text-center">
        <h3 className="text-lg font-medium text-text-primary mb-2">
          Terminal {terminalNumber}
        </h3>
        <p className="text-sm text-text-secondary mb-4">
          Quick launcher for Windows Terminal
        </p>
      </div>
      <button
        onClick={handleOpen}
        className="px-6 py-3 bg-accent hover:bg-accent/80 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
        Open Terminal {terminalNumber}
      </button>
    </div>
  );
}
