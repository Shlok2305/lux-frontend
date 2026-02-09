//setup axios interceptor to add Authoriztion header for some requests,read the authorization header from the useAuth hook
import axios from "axios";
import { getAccessToken } from "../utils/getAuthorizationToken";

const plainAxios = axios.create();

const protectedAxios = axios.create();
protectedAxios.interceptors.request.use(async (config) => {
  const authorizationToken = await getAccessToken();
  if (authorizationToken) {
    config.headers.Authorization = `Bearer ${authorizationToken}`;
  }
  return config;
});

export { plainAxios, protectedAxios };
