import { TCsrfResponse, TLoginPayload, TRegisterPayload } from '@/features/auth/types/auth.types';
import { apiClient } from '@/shared/api/api-client';
import { clearCsrfToken, setCsrfToken } from '@/shared/lib/csrf-store';

export async function getCsrfToken() {
  const response = await apiClient.get<TCsrfResponse>('/auth/csrf');
  setCsrfToken(response.data.csrfToken);
  return response.data;
}

export async function loginRequest(payload: TLoginPayload) {
  const response = await apiClient.post('/auth/login', payload);
  return response.data;
}

export async function registerRequest(payload: TRegisterPayload) {
  const response = await apiClient.post('/auth/register', payload);
  return response.data;
}

export async function logoutRequest() {
  await apiClient.post('/auth/logout');
  clearCsrfToken();
}
