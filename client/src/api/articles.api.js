import api from './axios';

export const getArticles = (params) => api.get('/articles', { params });
export const getTrendingArticles = () => api.get('/articles/trending');
export const getFeed = (params) => api.get('/articles/feed', { params });
export const getArticleBySlug = (slug) => api.get(`/articles/${slug}`);
export const getUserArticles = (userId, params) => api.get(`/articles/user/${userId}`, { params });
export const createArticle = (data) => api.post('/articles', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateArticle = (id, data) => api.put(`/articles/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteArticle = (id) => api.delete(`/articles/${id}`);
export const toggleLikeArticle = (id) => api.post(`/articles/${id}/like`);
