import { DashboardProvider } from './contexts/DashboardContext';
import TitleBar from './components/Layout/TitleBar';
import Grid from './components/Layout/Grid';

function App() {
  return (
    <DashboardProvider>
      <div className="flex flex-col h-screen">
        <TitleBar />
        <Grid />
      </div>
    </DashboardProvider>
  );
}

export default App;
