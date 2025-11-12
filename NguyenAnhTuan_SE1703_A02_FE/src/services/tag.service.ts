import tagApi from '../apis/tag.api';

export const getAllTags = async () => {
  const resp: any = await tagApi.getTags();
  // backend returns ApiResponse with Data = result (likely an array)
  const api = resp ?? {};
  const data = api.data ?? api.Data ?? api;
  // normalize to array of tag objects
  const items = data ?? [];
  return Array.isArray(items) ? items : [];
};

export default {
  getAllTags,
};
