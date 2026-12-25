
import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: "csrftoken",
  xsrfHeaderName: "X-CSRFToken",
  headers: {
    "Content-Type": "application/json",
  },
});

// Separate instance for refreshing tokens.
// This prevents the refresh request from triggering its own interceptor.
const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: "csrftoken",
  xsrfHeaderName: "X-CSRFToken",
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshSubscribers = [];

let onAuthenticationFailure = () => {};

export const setAuthenticationFailureHandler = (handler) => {
  onAuthenticationFailure = handler;
};

// Wait for an ongoing refresh request.
const subscribeToRefresh = (callback) => {
  refreshSubscribers.push(callback);
};

const notifyRefreshSubscribers = (success) => {
  refreshSubscribers.forEach((callback) => callback(success));
  refreshSubscribers = [];
};

// Initialize CSRF cookie before state-changing requests.
export const initializeCSRF = async () => {
  await api.get("/api/accounts/csrf/");
};

// Ensure CSRF is initialized for POST, PUT, PATCH and DELETE.
api.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase();

  const unsafeMethods = ["post", "put", "patch", "delete"];

  if (
    unsafeMethods.includes(method) &&
    !config.skipCSRF &&
    !config.url?.includes("/api/accounts/csrf/")
  ) {
    const cookieExists = document.cookie
      .split("; ")
      .some((cookie) => cookie.startsWith("csrftoken="));

    if (!cookieExists) {
      await initializeCSRF();
    }
  }

  return config;
});

// Refresh access token when an authenticated request returns 401.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    const excludedUrls = [
      "/api/accounts/login/",
      "/api/accounts/register/",
      "/api/accounts/token/refresh/",
      "/api/accounts/csrf/",
      "/api/accounts/logout/",
    ];

    if (
      excludedUrls.some((url) => requestUrl.includes(url)) ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        subscribeToRefresh((success) => {
          if (success) {
            resolve(api(originalRequest));
          } else {
            reject(error);
          }
        });
      });
    }

    isRefreshing = true;

    try {
      await refreshClient.post("/api/accounts/token/refresh/");

      notifyRefreshSubscribers(true);

      return api(originalRequest);
    } catch (refreshError) {
      notifyRefreshSubscribers(false);
      onAuthenticationFailure();

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
