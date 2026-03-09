import api from './api';

export const authService = {
  login: async (username, password) => {
    const params = new URLSearchParams();
    params.append('username', username);
    params.append('password', password);

    const response = await api.post('/auth/token', params);

    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token);
      window.dispatchEvent(new Event("storage"));
    }
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event("storage"));
  }
};