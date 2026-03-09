import api from './api';

export const templateService = {
  getTemplates: async (category = null) => {
    const params = category && category !== "All" ? { category } : {};
    const response = await api.get('/templates', { params });
    return response.data;
  }
};