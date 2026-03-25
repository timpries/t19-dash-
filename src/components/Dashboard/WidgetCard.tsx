interface WidgetCardProps {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
  onToggle: (id: string, enabled: boolean) => void;
  onRefresh: (id: string) => void;
}

export default function WidgetCard({
  id,
  name,
  icon,
  description,
  enabled,
  onToggle,
  onRefresh,
}: WidgetCardProps) {
  return (
    <div
      className={`p-4 rounded-lg border transition-colors ${
        enabled ? 'bg-panel border-border' : 'bg-panel/50 border-border/50'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <h4 className={`font-medium ${enabled ? 'text-text-primary' : 'text-text-secondary'}`}>
            {name}
          </h4>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onToggle(id, e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-secondary after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent peer-checked:after:bg-white"></div>
        </label>
      </div>
      <p className="text-sm text-text-secondary mb-3">{description}</p>
      <button
        onClick={() => onRefresh(id)}
        disabled={!enabled}
        className={`text-sm px-3 py-1 rounded transition-colors ${
          enabled
            ? 'bg-accent/20 text-accent hover:bg-accent/30'
            : 'bg-background text-text-secondary cursor-not-allowed'
        }`}
      >
        Refresh
      </button>
    </div>
  );
}
