import { alpha, createTheme } from '@mui/material/styles';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#4266b7',
      main: '#13388f',
      dark: '#0b2765',
      contrastText: '#ffffff',
    },
    secondary: {
      light: '#7dc2ff',
      main: '#3c9df6',
      dark: '#1f6fba',
      contrastText: '#ffffff',
    },
    success: {
      main: '#1f8f63',
    },
    warning: {
      main: '#d58b18',
    },
    error: {
      main: '#c64848',
    },
    info: {
      main: '#2563eb',
    },
    background: {
      default: '#f7f7f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#14213d',
      secondary: '#5f6b85',
    },
    divider: '#d7dfed',
  },
  typography: {
    fontFamily: '"Roboto", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          backgroundColor: '#f7f7f9',
          color: '#14213d',
        },
        '::selection': {
          backgroundColor: alpha('#13388f', 0.18),
        },
      },
    },
    MuiButton: {
      defaultProps: {
        variant: 'contained',
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
  },
});
