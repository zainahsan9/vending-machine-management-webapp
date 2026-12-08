import axios from "axios";
import { urls } from "../pages/urls";

const api = axios.create();

// Automatically attach access token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");

    // console.log("🚀 API REQUEST:", config.url);
    // console.log("🔑 ACCESS TOKEN EXISTS:", !!token);
    // console.log("🔄 REFRESH TOKEN EXISTS:", !!localStorage.getItem("refresh"));

    // console.log("🚀 API REQUEST:", config.method?.toUpperCase(), config.url);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // console.log("🔑 Access token attached");
    } else {
      console.warn("⚠️ No access token found!");
    }

    return config;
  },
  (error) => {
    console.error("❌ Request interceptor error:", error);
    return Promise.reject(error);
  },
);

// Keep one refresh request running if multiple APIs return 401 together
let refreshPromise = null;

api.interceptors.response.use(
  (response) => {
    // console.log(
    //   "✅ API SUCCESS:",
    //   response.config.method?.toUpperCase(),
    //   response.config.url,
    //   "Status:",
    //   response.status,
    // );

    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    console.error(
      "❌ API ERROR:",
      originalRequest?.url,
      "Status:",
      error.response?.status,
    );

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/token/refresh/")
    ) {
      console.warn("⚠️ Request cannot be retried.");
      return Promise.reject(error);
    }

    console.warn("⏳ Access token expired! Starting refresh process...");

    originalRequest._retry = true;

    try {
      const refreshToken = localStorage.getItem("refresh");

      if (!refreshToken) {
        console.error("❌ Refresh token not found!");
        throw new Error("Refresh token not found");
      }

      if (!refreshPromise) {
        console.log("🔄 Sending refresh token to Django...");

        refreshPromise = axios
          .post(urls.TOKEN_REFRESH, {
            refresh: refreshToken,
          })
          .then((response) => {
            const newAccess = response.data.access;

            if (!newAccess) {
              console.error("❌ New access token not received!");
              throw new Error("New access token not received");
            }

            localStorage.setItem("access", newAccess);

            // console.log("🎉 NEW ACCESS TOKEN GENERATED SUCCESSFULLY!");
            // console.log("💾 New access token saved in localStorage.");

            return newAccess;
          })
          .catch((refreshError) => {
            console.error("❌ TOKEN REFRESH FAILED");
            console.error("Django response:", refreshError.response?.data);
            console.error("Status:", refreshError.response?.status);
            return Promise.reject(refreshError);

            // throw refreshError;
          })
          .finally(() => {
            refreshPromise = null;
          });
      } else {
        console.log("⏳ Refresh already running. Waiting for its result...");
      }

      const newAccess = await refreshPromise;

      // console.log("🔁 Retrying original API request:", originalRequest.url);

      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${newAccess}`;

      return api(originalRequest);
    } catch (refreshError) {
      console.error("🚪 Session expired. Redirecting to login...");

      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");

      window.location.href = "/";

      return Promise.reject(refreshError);
    }
  },
);

export default api;
