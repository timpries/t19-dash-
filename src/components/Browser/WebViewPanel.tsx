import { useDashboard } from '../../contexts/DashboardContext';

export default function WebViewPanel() {
  const { state } = useDashboard();
  const defaultUrl = state.config?.browser.defaultUrl || 'https://calendar.google.com';

  return (
    <div className="w-full h-full bg-background">
      <iframe
        src={defaultUrl}
        className="w-full h-full border-0"
        title="WebView Panel"
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
  );
}
