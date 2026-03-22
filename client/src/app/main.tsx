import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.scss';
import App from './App.tsx';
import {AppThemeProvider} from "@/app/providers/theme/theme-provider.tsx";
import {GlobalErrorBoundary} from "@/app/providers/error/global-error-boundary.tsx";
import {StoreProvider} from "@/app/providers/store";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <StoreProvider>
          <AppThemeProvider>
              <GlobalErrorBoundary>
                  <App />
              </GlobalErrorBoundary>
          </AppThemeProvider>
      </StoreProvider>
  </StrictMode>,
);
