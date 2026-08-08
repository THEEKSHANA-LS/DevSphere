import api from './axios';

export const getComments = (articleId, params) => api.get(`/comments/${articleId}`, { params });
export const createComment = (data) => api.post('/comments', data);
export const deleteComment = (id) => api.delete(`/comments/${id}`);
export const toggleLikeComment = (id) => api.post(`/comments/${id}/like`);
