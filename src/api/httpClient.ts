import axios from "axios";

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.request.use((config) => {
  try {
    const accessToken = JSON.parse(
      localStorage.getItem("access_token") || "null",
    );
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
  } catch (error) {
    console.error("Error parsing access token:", error);
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) {
      console.log("Request canceled:", error.message);
      throw error;
    } else if (error.response?.status === 401) {
      localStorage.removeItem("access_token");
      console.error("Unauthorized access - 401. Access token removed.");
      window.dispatchEvent(new Event("auth:logout"));
    }
    throw error;
  },
);
