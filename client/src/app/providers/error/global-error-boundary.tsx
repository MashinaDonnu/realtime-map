import type { ErrorInfo, PropsWithChildren, ReactNode } from 'react';
import { Component } from 'react';
import { Alert, Box } from '@mui/material';

interface State {
  errorMessage: string | null;
}

export class GlobalErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = {
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      errorMessage: error.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application error boundary caught an error', error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.errorMessage) {
      return (
        <Box sx={{ padding: 2 }}>
          <Alert severity="error">{this.state.errorMessage}</Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}
