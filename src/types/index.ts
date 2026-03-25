export interface WidgetConfig {
  id: string;
  enabled: boolean;
  refreshInterval?: number;
  customSettings?: Record<string, unknown>;
}

export interface Widget {
  id: string;
  name: string;
  icon: string;
  description: string;
  config: WidgetConfig;
  data?: unknown;
  refresh: () => Promise<void>;
}

export interface Config {
  appearance: {
    theme: 'dark' | 'light';
  };
  behavior: {
    autoStart: boolean;
    minimizeToTray: boolean;
  };
  windowState: {
    width: number;
    height: number;
    x: number | null;
    y: number | null;
  };
  browser: {
    defaultUrl: string;
  };
  widgets: WidgetConfig[];
}
