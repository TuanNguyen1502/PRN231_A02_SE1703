import authApi from "../apis/auth.api";

interface LoginPayload {
  email: string;
  password: string;
}

/**
 * handleLogin calls the auth API, stores the access token (if returned)
 * under localStorage key `access_token` and returns the API response.
 */
export async function handleLogin(payload: LoginPayload) {
  try {
  const result: any = await authApi.login(payload);
  // result may be the parsed response body. Try to find token in common locations.
  const token = result?.data?.token ?? result?.token ?? result?.access_token ?? result?.data?.access_token;
    if (token) {
      // store token raw (string)
      try {
        localStorage.setItem("access_token", String(token));
      } catch (e) {
        console.warn("Could not persist access_token to localStorage", e);
      }
    }
    return result;
  } catch (err: any) {
    // normalize error to throw an object with message
    const message = err?.message ?? err?.msg ?? err?.error ?? JSON.stringify(err);
    throw { message, raw: err };
  }
}

export default {
  handleLogin,
};
