'use client';

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { getCsrfToken } from '@/features/auth/api/auth-api';
import { createQueryClient } from '@/shared/lib/query-client';
import { buildTheme } from '@/shared/lib/theme';

type TThemeMode = 'light' | 'dark';

type TThemeModeContextValue = {
  mode: TThemeMode;
  toggleMode: () => void;
};

const ThemeModeContext = createContext<TThemeModeContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<TThemeMode>('light');
  const [queryClient] = useState(() => createQueryClient());

  const theme = useMemo(() => buildTheme(mode), [mode]);

  function toggleMode() {
    setMode((currentMode) => (currentMode === 'light' ? 'dark' : 'light'));
  }

  useEffect(() => {
    getCsrfToken().catch(() => null);
  }, []);

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error('useThemeMode must be used inside AppProviders');
  }

  return context;
}
