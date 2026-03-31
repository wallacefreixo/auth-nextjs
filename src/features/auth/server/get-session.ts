import { cookies } from 'next/headers';
import { env } from '@/shared/config/env';

export type TServerSession = {
  user: {
    sub: string;
    email: string;
  };
};

export async function getServerSession(): Promise<TServerSession | null> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const response = await fetch(`${env.apiUrl}/auth/profile`, {
    method: 'GET',
    headers: {
      Cookie: cookieHeader,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}
