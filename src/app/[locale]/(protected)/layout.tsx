import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getServerSession } from '@/features/auth/server/get-session';

type TProtectedLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function ProtectedLayout({ children, params }: TProtectedLayoutProps) {
  const { locale } = await params;
  const session = await getServerSession();

  if (!session) {
    redirect(`/${locale}/login`);
  }

  return <>{children}</>;
}
