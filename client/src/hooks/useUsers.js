import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as usersApi from '@/api/users.api';
import toast from 'react-hot-toast';

export const useUserProfile = (username) => {
  return useQuery({
    queryKey: ['user', username],
    queryFn: () => usersApi.getUserProfile(username),
    select: (res) => res.data.data,
    enabled: !!username,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => usersApi.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Profile updated!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Update failed'),
  });
};

export const useFollowUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => usersApi.followUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Following!');
    },
  });
};

export const useUnfollowUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => usersApi.unfollowUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });
};

export const useSuggestedUsers = () => {
  return useQuery({
    queryKey: ['suggestedUsers'],
    queryFn: () => usersApi.getSuggestedUsers(),
    select: (res) => res.data.data.users,
    staleTime: 5 * 60 * 1000,
  });
};
