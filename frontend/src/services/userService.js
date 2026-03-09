import api from './api';

export const userService = {
  getMe: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },

  submitResult: async (wpm, accuracy) => {
    const response = await api.post('/practice/submit', { wpm, accuracy });
    return response.data;
  }
};