import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { invoke } from '@tauri-apps/api/core';
import type { Config, WidgetConfig } from '../types';

interface DashboardState {
  config: Config | null;
  loading: boolean;
}

type DashboardAction =
  | { type: 'SET_CONFIG'; payload: Config }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'UPDATE_WIDGET'; payload: WidgetConfig };

const initialState: DashboardState = {
  config: null,
  loading: true,
};

function dashboardReducer(state: DashboardState, action: DashboardAction): DashboardState {
  switch (action.type) {
    case 'SET_CONFIG':
      return { ...state, config: action.payload, loading: false };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'UPDATE_WIDGET':
      if (!state.config) return state;
      return {
        ...state,
        config: {
          ...state.config,
          widgets: state.config.widgets.map((w) =>
            w.id === action.payload.id ? action.payload : w
          ),
        },
      };
    default:
      return state;
  }
}

interface DashboardContextValue {
  state: DashboardState;
  dispatch: React.Dispatch<DashboardAction>;
  updateWidget: (widget: WidgetConfig) => Promise<void>;
  saveConfig: (config: Config) => Promise<void>;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  useEffect(() => {
    loadConfig();
  }, []);

  async function loadConfig() {
    try {
      const config = await invoke<Config>('get_config');
      dispatch({ type: 'SET_CONFIG', payload: config });
    } catch (error) {
      console.error('Failed to load config:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }

  async function saveConfig(config: Config) {
    await invoke('save_config', { config });
    dispatch({ type: 'SET_CONFIG', payload: config });
  }

  async function updateWidget(widget: WidgetConfig) {
    if (!state.config) return;
    const updatedWidgets = state.config.widgets.map((w) =>
      w.id === widget.id ? widget : w
    );
    const updatedConfig = { ...state.config, widgets: updatedWidgets };
    await saveConfig(updatedConfig);
  }

  return (
    <DashboardContext.Provider value={{ state, dispatch, updateWidget, saveConfig }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
