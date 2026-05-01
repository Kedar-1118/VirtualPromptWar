import axios from 'axios';

// PRODUCTION: Update VITE_API_URL in .env to your Railway backend URL
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 35000,
});

// ---- Chat ----
export const sendChatMessage = async (sessionId, messages) => {
  const res = await api.post('/chat', { sessionId, messages });
  return res.data;
};

// ---- Fact-Check ----
export const factCheck = async (claim) => {
  const res = await api.post('/factcheck', { claim });
  return res.data;
};

// ---- User ----
export const saveUser = async (userData) => {
  const res = await api.post('/user', userData);
  return res.data;
};

export const getUser = async (sessionId) => {
  const res = await api.get(`/user/${sessionId}`);
  return res.data;
};

// ---- Progress ----
export const saveQuizResult = async (resultData) => {
  const res = await api.post('/progress/quiz', resultData);
  return res.data;
};

export const saveLearningProgress = async (progressData) => {
  const res = await api.post('/progress/learning', progressData);
  return res.data;
};

export const getProgress = async (sessionId) => {
  const res = await api.get(`/progress/${sessionId}`);
  return res.data;
};

// ---- Settings ----
export const updateApiKey = async (apiKey) => {
  const res = await api.post('/settings/apikey', { apiKey });
  return res.data;
};

export const getApiStatus = async () => {
  const res = await api.get('/settings/status');
  return res.data;
};

// ---- Health ----
export const healthCheck = async () => {
  const res = await api.get('/health');
  return res.data;
};

export default api;
