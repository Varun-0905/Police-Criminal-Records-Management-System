import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// Auth API
export const authService = {
  login: async (username: string, password: string) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },

  register: async (username: string, password: string) => {
    const response = await api.post('/auth/register', { username, password });
    return response.data;
  },

  // Delete user by UID
  deleteUser: async (uid: number) => {
    const response = await api.delete(`/auth/delete/${uid}`);
    return response.data;
  }
};

// Police records API
export const policeService = {
  getAll: async () => {
    const response = await api.get('/police');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/police/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/police', data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await api.put(`/police/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/police/${id}`);
    return response.data;
  }
};

// Criminal records API
export const criminalService = {
  getAll: async () => {
    const response = await api.get('/criminals');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/criminals/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/criminals', data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await api.put(`/criminals/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/criminals/${id}`);
    return response.data;
  }
};

export default api;
