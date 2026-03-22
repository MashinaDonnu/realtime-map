import './App.scss';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Box, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { useStore } from '@/app/providers/store';
import { GlobalErrorHandler } from '@/app/providers/error/global-error-handler.tsx';
import { Router } from './providers/router';

function App() {
    const { sessionStore } = useStore();

    useEffect(() => {
        void sessionStore.restoreSession();
    }, [sessionStore]);

    if (sessionStore.isLoading) {
        return (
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
    }

    return (
        <>
            <GlobalErrorHandler />
            <Router />
        </>
    );
}

export default App;
