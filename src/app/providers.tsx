'use client';

import { ReactNode } from 'react';
import { AppProviders } from '@/shared/providers/app-providers';

export function Providers({ children }: { children: ReactNode }) {
  return <AppProviders>{children}</AppProviders>;
}
