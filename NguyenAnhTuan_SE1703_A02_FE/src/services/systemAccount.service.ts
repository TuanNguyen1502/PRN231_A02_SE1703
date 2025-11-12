import systemApi from '../apis/systemAccount.api';

export const getAllAccounts = async () => {
  const resp: any = await systemApi.getSystemAccounts();
  // API old-format: { message, statusCode, data: [...] }
  const list = resp?.data ?? resp ?? [];
  return Array.isArray(list) ? list : [];
};

export const createAccount = async (payload: { accountName: string; accountEmail: string; accountRole: number; accountPassword: string }) => {
  const resp: any = await systemApi.createSystemAccount(payload);
  // server returns wrapper; success when statusCode 200 or similar
  return resp;
};

export const getAccountById = async (id: number) => {
  const resp: any = await systemApi.getSystemAccountById(id);
  // resp may be { message, statusCode, data }
  return resp?.data ?? resp ?? null;
};

export const getProfile = async () => {
  const resp: any = await systemApi.getProfile();
  return resp?.data ?? resp ?? null;
};

export const deleteAccount = async (id: number) => {
  const resp: any = await systemApi.deleteSystemAccount(id);
  return resp;
};

export default {
  getAllAccounts,
};
