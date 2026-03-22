import { Navigate, createBrowserRouter } from 'react-router-dom';
import { AuthPage } from '../../pages/auth';
import { MapPage } from '../../pages/map';
import { RoutePaths } from './route-paths.ts';

export const router = createBrowserRouter([
  {
    path: RoutePaths.AUTH,
    element: <AuthPage />,
  },
  {
    path: RoutePaths.MAP,
    element: <MapPage />,
  },
  {
    path: '*',
    element: <Navigate to={RoutePaths.AUTH} replace />,
  },
]);
