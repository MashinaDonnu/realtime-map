import { RouterProvider } from 'react-router-dom';
import { router } from '@/app/router/routes.tsx';

export const Router = () => {
  return <RouterProvider router={router} />;
};
