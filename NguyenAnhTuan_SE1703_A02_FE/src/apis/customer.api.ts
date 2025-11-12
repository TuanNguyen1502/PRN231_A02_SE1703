import axios from "axios";
import { toast } from 'react-toastify';
import useAuthStore from '../stores/useAuthStore';

const config = {
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 3000000,
  headers: {
    "Content-Type": "application/json",
  },
};

const instance = axios.create(config);

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token")?.replaceAll('"', "");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn("No token found in localStorage");
    }
    return config;
  },
  (error) => {
    console.error("Error in request interceptor:", error);
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => {
    if (response?.data) {
      // console.log("response", response);
      return response.data;
    }
    return response;
  },
  async (error) => {
    console.error("Error in response interceptor:", error?.response?.status);
    const originalRequest = error?.config;
    const status = error?.response?.status;

    // Try refresh token flow on 401 (only once per request)
    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
  try {
  // call refresh endpoint using plain axios to avoid interceptor recursion
  const base = config.baseURL || import.meta.env.VITE_API_BASE_URL;
  const refreshResp = await axios.post(`${base}/auth/refresh`, {}, { withCredentials: true });
        const newToken = refreshResp?.data?.data?.token ?? refreshResp?.data?.token ?? refreshResp?.data?.access_token;
        if (newToken) {
          try { localStorage.setItem('access_token', String(newToken)); } catch (e) { console.warn(e); }
          // set header and retry original request
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return instance(originalRequest);
        }
      } catch (refreshErr) {
        console.error('Refresh token failed', refreshErr);
        try {
          // logout the user via the store
          const store = useAuthStore as any;
          if (store?.getState) store.getState().logout();
        } catch (e) {
          console.warn('Could not call logout from interceptor', e);
        }
        try { toast.error('Phiên đã hết hạn, vui lòng đăng nhập lại'); } catch (_) {}
        // fall through to reject
      }
    }

    if (error?.response?.data) {
      return Promise.reject(error.response.data);
    }
    return Promise.reject(error);
  }
);

export default instance;
