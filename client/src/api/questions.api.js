import api from './axios';

export const getQuestions = (params) => api.get('/questions', { params });
export const getQuestionById = (id) => api.get(`/questions/${id}`);
export const createQuestion = (data) => api.post('/questions', data);
export const createAnswer = (id, data) => api.post(`/questions/${id}/answer`, data);
export const voteQuestion = (id, data) => api.post(`/questions/${id}/vote`, data);
export const voteAnswer = (id, data) => api.post(`/questions/answers/${id}/vote`, data);
export const acceptAnswer = (id) => api.post(`/questions/answers/${id}/accept`);
