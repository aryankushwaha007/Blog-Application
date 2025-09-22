import { api, authHeader } from './api.js';

export const listBlogs = async (page = 1, limit = 10, q = '') => {
  try {
    const { data } = await api.get('/blogs', { params: { page, limit, q } });
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};

export const getBlog = async (id) => {
  try {
    const { data } = await api.get(`/blogs/${id}`);
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};

export const createBlog = async (payload, token) => {
  try {
    const { data } = await api.post('/blogs', payload, authHeader(token));
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};

export const updateBlog = async (id, payload, token) => {
  try {
    const { data } = await api.put(`/blogs/${id}`, payload, authHeader(token));
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};

export const deleteBlog = async (id, token) => {
  try {
    const { data } = await api.delete(`/blogs/${id}`, authHeader(token));
    return data;
  } catch (e) {
    return e.response?.data || { success: false };
  }
};


