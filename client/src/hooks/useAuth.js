import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { setCredentials, logout as logoutAction } from '@/store/slices/authSlice';
import * as authApi from '@/api/auth.api';
import toast from 'react-hot-toast';

export const useLogin = () => {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (data) => authApi.loginUser(data),
    onSuccess: (res) => {
      dispatch(setCredentials(res.data.data.user));
      toast.success('Welcome back!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Login failed');
    },
  });
};

export const useRegister = () => {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (data) => authApi.registerUser(data),
    onSuccess: (res) => {
      dispatch(setCredentials(res.data.data.user));
      toast.success('Account created!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Registration failed');
    },
  });
};

export const useLogout = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authApi.logoutUser(),
    onSuccess: () => {
      dispatch(logoutAction());
      queryClient.clear();
      toast.success('Logged out');
    },
  });
};

export const useMe = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: () => authApi.getMe(),
    select: (res) => res.data.data.user,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
