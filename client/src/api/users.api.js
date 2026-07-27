import api from './axios';

export const getUserProfile = (username) => api.get(`/users/${username}`);
export const updateProfile = (data) => api.put('/users/profile', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateCoverImage = (data) => api.put('/users/cover-image', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const followUser = (id) => api.post(`/users/follow/${id}`);
export const unfollowUser = (id) => api.post(`/users/unfollow/${id}`);
export const getFollowers = (id) => api.get(`/users/${id}/followers`);
export const getFollowing = (id) => api.get(`/users/${id}/following`);
export const getSuggestedUsers = () => api.get('/users/suggested');
