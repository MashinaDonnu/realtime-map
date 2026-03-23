import { Navigate, createBrowserRouter } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';
import { observer } from 'mobx-react-lite';
import type { PropsWithChildren } from 'react';
import { useStore } from '@/app/providers/store';
import { AuthPage } from '../../pages/auth';
import { MapPage } from '../../pages/map';
import { RoutePaths } from './route-paths.ts';

const FullPageLoader = () => (
  <Box
    sx={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <CircularProgress />
  </Box>
);

const ProtectedRoute = observer(({ children }: PropsWithChildren) => {
  const { sessionStore } = useStore();

  if (!sessionStore.isSessionResolved || sessionStore.isLoading) {
    return <FullPageLoader />;
  }

  if (!sessionStore.isAuthorized) {
    return <Navigate to={RoutePaths.AUTH} replace />;
  }

  return children;
});

const GuestRoute = observer(({ children }: PropsWithChildren) => {
  const { sessionStore } = useStore();

  if (!sessionStore.isSessionResolved || sessionStore.isLoading) {
    return <FullPageLoader />;
  }

  if (sessionStore.isAuthorized) {
    return <Navigate to={RoutePaths.MAP} replace />;
  }

  return children;
});

export const router = createBrowserRouter([
  {
    path: RoutePaths.AUTH,
    element: (
      <GuestRoute>
        <AuthPage />
      </GuestRoute>
    ),
  },
  {
    path: RoutePaths.MAP,
    element: (
      <ProtectedRoute>
        <MapPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <Navigate to={RoutePaths.AUTH} replace />,
  },
]);
