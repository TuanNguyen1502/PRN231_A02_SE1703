import api from './customer.api';

const basePath = '/categories';

export const getCategories = async (params?: Record<string, any>) => {
  // pass query params to API (pageCurrent, pageSize, filters)
  const resp: any = await api.get(basePath, { params });
  return resp;
};

export const getCategoryById = async (id: number) => {
  const resp: any = await api.get(`${basePath}/${id}`);
  return resp;
};

export const createCategory = async (payload: any) => {
  const resp: any = await api.post(basePath, payload);
  return resp;
};

export const updateCategory = async (id: number, payload: any) => {
  const resp: any = await api.put(`${basePath}/${id}`, payload);
  return resp;
};

export const deleteCategory = async (id: number) => {
  const resp: any = await api.delete(`${basePath}/${id}`);
  return resp;
};

export default {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
