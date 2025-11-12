import categoryApi from '../apis/category.api';

export const getAllCategories = async (opts?: { name?: string; parentCategoryId?: number | null; isActive?: boolean | null; pageCurrent?: number; pageSize?: number; }) => {
  const params: Record<string, any> = {};
  params.pageCurrent = opts?.pageCurrent ?? 1;
  params.pageSize = opts?.pageSize ?? 10;
  if (opts?.name) params.name = opts.name;
  if (opts?.parentCategoryId !== undefined && opts.parentCategoryId !== null) params.parentCategoryId = opts.parentCategoryId;
  if (opts?.isActive !== undefined && opts.isActive !== null) params.isActive = opts.isActive;

  const resp: any = await categoryApi.getCategories(params);
  // resp expected to be ApiResponse with Data = PageResult
  // axios interceptor returns response.data, which should be the ApiResponse object
  const apiResponse = resp ?? {};
  const page = apiResponse.data ?? apiResponse.Data ?? apiResponse;

  // Normalize page fields (handle possible casing differences)
  const pageCurrent = page?.pageCurrent ?? page?.PageCurrent ?? 1;
  const pageSize = page?.pageSize ?? page?.PageSize ?? 10;
  const total = page?.total ?? page?.Total ?? 0;
  const items = page?.data ?? page?.Data ?? [];

  return {
    pageCurrent,
    pageSize,
    total,
    data: Array.isArray(items) ? items : [],
  };
};

export const getCategory = async (id: number) => {
  const resp: any = await categoryApi.getCategoryById(id);
  const api = resp ?? {};
  const data = api.data ?? api.Data ?? api;
  return data ?? null;
};

export const createCategory = async (payload: any) => {
  const resp: any = await categoryApi.createCategory(payload);
  const api = resp ?? {};
  const statusCode = api.statusCode ?? api.StatusCode ?? api.status ?? (api?.data?.statusCode) ?? 0;
  const success = statusCode === 200 || statusCode === 201 || api?.success === true || api?.isSuccessful === true;
  const message = api.message ?? api.Message ?? (api?.data?.message) ?? (success ? 'Success' : 'Failed');
  const data = api.data ?? api.Data ?? null;
  return { success, message, statusCode, data };
};

export const updateCategory = async (id: number, payload: any) => {
  const resp: any = await categoryApi.updateCategory(id, payload);
  const api = resp ?? {};
  const statusCode = api.statusCode ?? api.StatusCode ?? api.status ?? (api?.data?.statusCode) ?? 0;
  const success = statusCode === 200 || statusCode === 201 || api?.success === true || api?.isSuccessful === true;
  const message = api.message ?? api.Message ?? (api?.data?.message) ?? (success ? 'Success' : 'Failed');
  const data = api.data ?? api.Data ?? null;
  return { success, message, statusCode, data };
};

export const deleteCategory = async (id: number) => {
  const resp: any = await categoryApi.deleteCategory(id);
  const api = resp ?? {};
  const statusCode = api.statusCode ?? api.StatusCode ?? api.status ?? (api?.data?.statusCode) ?? 0;
  const success = statusCode === 200 || statusCode === 204 || api?.success === true || api?.isSuccessful === true;
  const message = api.message ?? api.Message ?? (api?.data?.message) ?? (success ? 'Success' : 'Failed');
  const data = api.data ?? api.Data ?? null;
  return { success, message, statusCode, data };
};

export default {
  getAllCategories,
  getCategory,
  createCategory,
  updateCategory,
};
