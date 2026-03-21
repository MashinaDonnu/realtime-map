import type { FC } from 'react'
import { Box } from '@mui/material'
import { AuthForm } from '@/features/auth'

export const AuthPage: FC = () => {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <AuthForm />
    </Box>
  )
}
