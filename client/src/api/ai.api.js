import api from './axios';

export const generateContent = (data) => api.post('/ai/generate-content', data);
export const explainCode = (data) => api.post('/ai/explain-code', data);
export const improveGrammar = (data) => api.post('/ai/improve-grammar', data);
export const generateTags = (data) => api.post('/ai/generate-tags', data);
