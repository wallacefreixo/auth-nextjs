'use client';

import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Box, Button, Paper, Typography } from '@mui/material';
import { useLogoutMutation } from '@/features/auth/hooks/use-auth-mutations';

export function DashboardView() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('dashboard');
  const tCommon = useTranslations('common');
  const logoutMutation = useLogoutMutation();

  async function handleLogout() {
    await logoutMutation.mutateAsync();
    router.push(`/${locale}/login`);
    router.refresh();
  }

  return (
    <Paper sx={{ mt: 8, p: 4 }}>
      <Box sx={{ display: 'grid', gap: 2 }}>
        <Typography variant="h4"> {tCommon('dashboard')}</Typography>
        <Typography variant="body1"> {t('description')}</Typography>

        <Button
          variant="contained"
          color="error"
          onClick={handleLogout}
          sx={{ width: 'fit-content' }}
        >
          {t('logout')}
        </Button>
      </Box>
    </Paper>
  );
}
