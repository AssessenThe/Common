import { AppProvider } from './context/AppContext';
import Workspace from './components/layout/Workspace';

export default function App() {
  return (
    <AppProvider>
      <Workspace />
    </AppProvider>
  );
}
