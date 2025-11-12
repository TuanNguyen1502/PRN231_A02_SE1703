import instance from "./customer.api";

const authApi = {
  // login: POST /auth/login
  login: (payload: { email: string; password: string }) => {
    // instance returns response.data thanks to response interceptor
    return instance.post("/auth/login", payload);
  },
};

export default authApi;
