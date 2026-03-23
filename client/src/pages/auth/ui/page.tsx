import type { FC } from 'react';
import { Box } from '@mui/material';
import {AuthForm} from '@/pages/auth/ui/auth-form.tsx';

export const AuthPage: FC = () => {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <AuthForm />
    </Box>
  );
};
