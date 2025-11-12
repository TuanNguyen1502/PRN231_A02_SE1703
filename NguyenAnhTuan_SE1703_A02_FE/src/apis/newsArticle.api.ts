import api from './customer.api';

const basePath = '/news-articles';

export const getNewsArticles = async (params?: Record<string, any>) => {
  // params will be forwarded as query parameters, e.g. { title, categoryId, newsStatus, pageCurrent, pageSize }
  const resp: any = await api.get(basePath, { params });
  return resp;
};

export const getNewsArticleById = async (id: number) => {
  const resp: any = await api.get(`${basePath}/${id}`);
  return resp;
};

export const createNewsArticle = async (payload: any) => {
  const resp: any = await api.post(basePath, payload);
  return resp;
};

export const updateNewsArticle = async (id: number, payload: any) => {
  const resp: any = await api.put(`${basePath}/${id}`, payload);
  return resp;
};

export const deleteNewsArticle = async (id: number) => {
  const resp: any = await api.delete(`${basePath}/${id}`);
  return resp;
};

export default {
  getNewsArticles,
  getNewsArticleById,
  createNewsArticle,
  updateNewsArticle,
  deleteNewsArticle,
};
