import { QueueProvider } from './context/QueueContext';
import Layout from './components/Layout';

function App() {
  return (
    <QueueProvider>
      <Layout />
    </QueueProvider>
  );
}

export default App;
