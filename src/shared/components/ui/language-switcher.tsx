'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Box, MenuItem, Select, SelectChangeEvent } from '@mui/material';

export default function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(event: SelectChangeEvent) {
    const nextLocale = event.target.value;
    const segments = pathname.split('/').filter(Boolean);

    if (segments.length > 0) {
      segments[0] = nextLocale;
    } else {
      segments.push(nextLocale);
    }

    router.push(`/${segments.join('/')}`);
  }

  return (
    <Select
      size="small"
      value={locale}
      onChange={handleChange}
      aria-label={t('ariaLabel')}
      sx={{
        minWidth: 90,
        color: 'inherit',
        '& .MuiSelect-icon': {
          color: 'inherit',
        },
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: 'currentColor',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: 'currentColor',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: 'currentColor',
        },
      }}
    >
      <MenuItem value="pt">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>🇧🇷</span>
          {t('portuguese')}
        </Box>
      </MenuItem>
      <MenuItem value="en">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>🇺🇸</span>
          {t('english')}
        </Box>
      </MenuItem>
    </Select>
  );
}
