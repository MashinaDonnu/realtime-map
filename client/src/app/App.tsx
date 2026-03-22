import './App.scss';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { StoreProvider } from '@/app/providers/store';
import { AppThemeProvider } from '@/app/providers/theme/theme-provider.tsx';
import { Router } from './providers/router';

function App() {
  return (
    <StoreProvider>
      <AppThemeProvider>
        <Router />
      </AppThemeProvider>
    </StoreProvider>
  );
}

export default App;
