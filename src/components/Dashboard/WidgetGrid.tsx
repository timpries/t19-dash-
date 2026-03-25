import { useDashboard } from '../../contexts/DashboardContext';
import WidgetCard from './WidgetCard';

const BUILT_IN_WIDGETS = [
  { id: 'calendar', name: 'Calendar', icon: '📅', description: 'Google Calendar integration' },
  { id: 'todo', name: 'Todo', icon: '✅', description: 'Task management' },
  { id: 'system', name: 'System Monitor', icon: '💻', description: 'CPU, RAM, Disk usage' },
  { id: 'crypto', name: 'Crypto', icon: '💰', description: 'Cryptocurrency prices' },
  { id: 'news', name: 'AI News', icon: '📰', description: 'Latest AI news and articles' },
];

export default function WidgetGrid() {
  const { state, updateWidget } = useDashboard();

  const handleToggle = async (id: string, enabled: boolean) => {
    const widget = state.config?.widgets.find((w) => w.id === id);
    if (widget) {
      await updateWidget({ ...widget, enabled });
    }
  };

  const handleRefresh = (id: string) => {
    console.log(`Refreshing widget: ${id}`);
  };

  const getWidgetEnabled = (id: string) => {
    return state.config?.widgets.find((w) => w.id === id)?.enabled ?? false;
  };

  return (
    <div className="h-full overflow-auto p-2">
      <div className="grid grid-cols-1 gap-3">
        {BUILT_IN_WIDGETS.map((widget) => (
          <WidgetCard
            key={widget.id}
            id={widget.id}
            name={widget.name}
            icon={widget.icon}
            description={widget.description}
            enabled={getWidgetEnabled(widget.id)}
            onToggle={handleToggle}
            onRefresh={handleRefresh}
          />
        ))}
      </div>
    </div>
  );
}
