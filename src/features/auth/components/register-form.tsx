'use client';

import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, CircularProgress, Paper, TextField, Typography } from '@mui/material';
import { useRegisterMutation } from '@/features/auth/hooks/use-auth-mutations';
import { registerSchema, type TRegisterFormData } from '@/features/auth/schemas/register-schema';

export function RegisterForm() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('login');
  const tCommon = useTranslations('common');
  const registerMutation = useRegisterMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  async function onSubmit(data: TRegisterFormData) {
    try {
      await registerMutation.mutateAsync(data);
      router.push(`/${locale}/login`);
    } catch {
      return;
    }
  }

  return (
    <Paper sx={{ maxWidth: 420, mx: 'auto', mt: 8, p: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {tCommon('register')}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        sx={{ display: 'grid', gap: 2 }}
      >
        {registerMutation.error ? <Alert severity="error">{t('error')}</Alert> : null}

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={tCommon('emailLabel')}
              type="email"
              fullWidth
              required
              autoComplete="email"
              error={!!errors.email}
              helperText={errors.email ? tCommon('emailHelper') : ''}
            />
          )}
        />
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={tCommon('passwordLabel')}
              type="password"
              fullWidth
              required
              autoComplete="new-password"
              error={!!errors.password}
              helperText={errors.password ? tCommon('passwordHelper') : ''}
            />
          )}
        />

        <Button type="submit" variant="contained" disabled={registerMutation.isPending}>
          {registerMutation.isPending ? (
            <CircularProgress size={25} color="inherit" />
          ) : (
            tCommon('register')
          )}
        </Button>
      </Box>
    </Paper>
  );
}
