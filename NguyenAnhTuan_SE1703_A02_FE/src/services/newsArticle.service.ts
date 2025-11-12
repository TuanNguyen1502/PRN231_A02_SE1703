import newsApi from '../apis/newsArticle.api';

export const getAllNews = async (params?: Record<string, any>) => {
  const resp: any = await newsApi.getNewsArticles(params);
  // This service previously returned an array. With paged responses it may return ApiResponse.Data = PageResult.
  // Return the raw response so callers can handle PageResult shapes; helpers in pages will parse page result.
  return resp;
};

export const getNews = async (id: number) => {
  const resp: any = await newsApi.getNewsArticleById(id);
  return resp?.data ?? resp ?? null;
};

export const createNews = async (payload: any) => {
  const resp: any = await newsApi.createNewsArticle(payload);
  return resp;
};

export const updateNews = async (id: number, payload: any) => {
  const resp: any = await newsApi.updateNewsArticle(id, payload);
  return resp;
};

export const deleteNews = async (id: number) => {
  const resp: any = await newsApi.deleteNewsArticle(id);
  return resp;
};

export default {
  getAllNews,
  getNews,
  createNews,
  updateNews,
  deleteNews,
};
