import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export const api = axios.create({
  baseURL,
  withCredentials: true
});

export const setAuthSession = ({ accessToken, csrfToken }) => {
  if (accessToken) {
    api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    localStorage.setItem("accessToken", accessToken);
  }

  if (csrfToken) {
    api.defaults.headers.common["x-csrf-token"] = csrfToken;
    localStorage.setItem("csrfToken", csrfToken);
  }
};

export const restoreAuthSession = () => {
  const accessToken = localStorage.getItem("accessToken");
  const csrfToken = localStorage.getItem("csrfToken");

  if (accessToken) {
    api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  }

  if (csrfToken) {
    api.defaults.headers.common["x-csrf-token"] = csrfToken;
  }
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (
      error.response?.status === 401 &&
      !error.config?._retry &&
      !String(error.config?.url ?? "").includes("/auth/refresh")
    ) {
      error.config._retry = true;
      try {
        const refreshResponse = await api.post("/auth/refresh");
        setAuthSession(refreshResponse.data);
        error.config.headers = {
          ...error.config.headers,
          Authorization: api.defaults.headers.common.Authorization,
          "x-csrf-token": api.defaults.headers.common["x-csrf-token"]
        };
        return api.request(error.config);
      } catch {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("csrfToken");
        localStorage.removeItem("user");
      }
    }

    throw error;
  }
);
