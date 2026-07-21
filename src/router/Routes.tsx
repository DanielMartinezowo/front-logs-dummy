// Configuración de rutas: Dashboard (/) y LogList (/logs), ambas envueltas en el Layout.
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Dashboard } from '../pages/Dashboard';
import { LogList } from '../pages/LogList';

export const Routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Dashboard />,
      },
      {
        path: '/logs',
        element: <LogList />,
      },
    ],
  },
]);
