import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import * as articlesApi from '@/api/articles.api';
import toast from 'react-hot-toast';

export const useArticles = (params) => {
  return useQuery({
    queryKey: ['articles', params],
    queryFn: () => articlesApi.getArticles(params),
    select: (res) => res.data,
    staleTime: 2 * 60 * 1000,
  });
};

export const useTrendingArticles = () => {
  return useQuery({
    queryKey: ['articles', 'trending'],
    queryFn: () => articlesApi.getTrendingArticles(),
    select: (res) => res.data.data.articles,
    staleTime: 5 * 60 * 1000,
  });
};

export const useFeed = (params) => {
  return useQuery({
    queryKey: ['feed', params],
    queryFn: () => articlesApi.getFeed(params),
    select: (res) => res.data,
  });
};

export const useArticle = (slug) => {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: () => articlesApi.getArticleBySlug(slug),
    select: (res) => res.data.data.article,
    enabled: !!slug,
  });
};

export const useCreateArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => articlesApi.createArticle(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      toast.success('Article created!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create article'),
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => articlesApi.updateArticle(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      toast.success('Article updated!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update'),
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => articlesApi.deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      toast.success('Article deleted');
    },
  });
};

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => articlesApi.toggleLikeArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article'] });
    },
  });
};
