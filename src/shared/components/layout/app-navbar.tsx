'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import LanguageSwitcher from '@/shared/components/ui/language-switcher';
import ThemeSwitcher from '@/shared/components/ui/theme-switcher';

type TAppNavbarProps = {
  isAuthenticated: boolean;
};

export default function AppNavbar({ isAuthenticated }: TAppNavbarProps) {
  const locale = useLocale();
  const t = useTranslations('common');

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {t('appName')}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isAuthenticated ? (
            <Button component={Link} href={`/${locale}/dashboard`} color="inherit">
              {t('dashboard')}
            </Button>
          ) : (
            <>
              <Button component={Link} href={`/${locale}/login`} color="inherit">
                {t('login')}
              </Button>
              <Button component={Link} href={`/${locale}/register`} color="inherit">
                {t('register')}
              </Button>
            </>
          )}

          <LanguageSwitcher />
          <ThemeSwitcher />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
