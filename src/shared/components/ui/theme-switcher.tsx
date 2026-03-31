'use client';

import { useTranslations } from 'next-intl';
import { IconButton, Tooltip } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useThemeMode } from '@/shared/providers/app-providers';

export default function ThemeSwitcher() {
  const t = useTranslations('theme');
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip title={t('toggle')}>
      <IconButton onClick={toggleMode} color="inherit" aria-label={t('toggle')}>
        {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
