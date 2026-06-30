import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { clearAuth, getUserToken } from "./utility/cache";

const api = axios.create({
  baseURL: "https://mock-opay-backend.onrender.com",
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await getUserToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log(
      `[${config.method?.toUpperCase()}] ${config.baseURL}${config.url}`,
    );

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;

    switch (status) {
      case 401:
        break;

      case 403:
        console.warn("Forbidden");
        break;

      case 500:
        console.error("Server error");
        break;

      default:
        break;
    }

    return Promise.reject(error);
  },
);

export default api;
