import api from './axios';

export const getDashboardStats = () => api.get('/admin/stats');
export const getAdminUsers = (params) => api.get('/admin/users', { params });
export const updateUserRole = (id, data) => api.put(`/admin/users/${id}/role`, data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
