'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { loginUser, getCurrentUser, logoutUser } from '@/actions/auth';
import { LoginCredentials } from '@/lib/types';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    error
  } = useQuery({
    queryKey: ['auth', 'current-user'],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (response) => {
      if (response.success) {
        localStorage.setItem('auth-token', response.data.token);
        queryClient.setQueryData(['auth', 'current-user'], response);
        router.push('/dashboard');
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
      router.push('/login');
    },
  });

  return {
    user: user?.data,
    isLoading,
    isAuthenticated: !!user?.success,
    error: error || (user?.success === false ? new Error(user.message) : null),
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
  };
}