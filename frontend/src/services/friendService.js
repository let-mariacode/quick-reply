import api from './api';

export const friendService = {
  getFriends: async () => {
    const response = await api.get('/friends');
    return response.data;
  },

  addFriend: async (username) => {
    const response = await api.post('/friends/add', null, {
      params: { friend_username: username }
    });
    return response.data;
  },

  removeFriend: async (friendId) => {
    const response = await api.delete(`/friends/${friendId}`);
    return response.data;
  }
};