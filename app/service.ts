import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

const api = axios.create({
  baseURL: "https://mock-opay-backend.onrender.com",
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Example: attach auth token
    // const token = await getAccessToken();

    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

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
        // logout user
        // navigate to login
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
