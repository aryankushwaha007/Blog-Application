import { api, authHeader } from './api.js';

export const register = async (name, email, password) => {
  try {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data;
  } catch (e) {
    return e.response?.data || { success: false, message: 'Signup failed' };
  }
};

export const login = async (email, password) => {
  try {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  } catch (e) {
    return e.response?.data || { success: false, message: 'Login failed' };
  }
};

export const getProfile = async (token) => {
  try {
    const { data } = await api.get('/auth/profile', authHeader(token));
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};

export const updateProfile = async (payload, token) => {
  try {
    const { data } = await api.put('/auth/profile', payload, authHeader(token));
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};


