'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { loginRequest, logoutRequest, registerRequest } from '@/features/auth/api/auth-api';

const queryKey = ['auth', 'profile'];

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey });
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: registerRequest,
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: async () => {
      await queryClient.removeQueries({ queryKey });
    },
  });
}
