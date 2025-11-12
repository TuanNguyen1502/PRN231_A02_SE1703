import api from './customer.api';

const basePath = '/tags';

export const getTags = async () => {
  const resp: any = await api.get(basePath);
  return resp;
};

export const getTagById = async (id: number) => {
  const resp: any = await api.get(`${basePath}/${id}`);
  return resp;
};

export const createTag = async (payload: any) => {
  const resp: any = await api.post(basePath, payload);
  return resp;
};

export const updateTag = async (id: number, payload: any) => {
  const resp: any = await api.put(`${basePath}/${id}`, payload);
  return resp;
};

export default {
  getTags,
  getTagById,
  createTag,
  updateTag,
};
