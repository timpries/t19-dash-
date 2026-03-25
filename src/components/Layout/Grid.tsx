import Panel from './Panel';
import TerminalLauncher from '../Launchers/TerminalLauncher';
import BrowserLauncher from '../Launchers/BrowserLauncher';
import WidgetGrid from '../Dashboard/WidgetGrid';
import WebViewPanel from '../Browser/WebViewPanel';

export default function Grid() {
  return (
    <div className="flex-1 p-2 grid grid-cols-2 grid-rows-2 gap-2">
      <Panel title="Terminal 1">
        <TerminalLauncher terminalNumber={1} />
      </Panel>
      <Panel title="Browser">
        <WebViewPanel />
      </Panel>
      <Panel title="Terminal 2">
        <TerminalLauncher terminalNumber={2} />
      </Panel>
      <Panel title="Widgets">
        <WidgetGrid />
      </Panel>
    </div>
  );
}
