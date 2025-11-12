import api from './customer.api';

// Wrapper for system account endpoints
const basePath = '/system-accounts';

export const getSystemAccounts = async () => {
  // axios instance interceptor returns response.data, which for our API is { message, statusCode, data }
  const resp: any = await api.get(basePath);
  return resp; // caller/service will extract resp.data
};

export const createSystemAccount = async (payload: any) => {
  // payload should match { accountName, accountEmail, accountRole, accountPassword }
  const resp: any = await api.post(basePath, payload);
  return resp;
};

export const getSystemAccountById = async (id: number) => {
  const resp: any = await api.get(`${basePath}/${id}`);
  return resp;
};

export const getProfile = async () => {
  const resp: any = await api.get(`${basePath}/profile`);
  return resp;
};

export const deleteSystemAccount = async (id: number) => {
  const resp: any = await api.delete(`${basePath}/${id}`);
  return resp;
};

export default {
  getSystemAccounts,
  createSystemAccount,
  getSystemAccountById,
  getProfile,
  deleteSystemAccount,
};
