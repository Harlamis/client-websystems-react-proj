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
  (error: unknown) => {
    if (axios.isCancel(error)) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const responseMessage = error.response?.data?.message;
      const status = error.response?.status;
      const message =
        typeof responseMessage === "string" && responseMessage
          ? responseMessage
          : status === 401
            ? "Невірне ім’я користувача або пароль."
            : status === 400
              ? "Некоректний запит. Перевірте введені дані."
              : error.message;

      if (status === 401) {
        localStorage.removeItem("access_token");
        console.error("Unauthorized access - 401. Access token removed.");
        window.dispatchEvent(new Event("auth:logout"));
      }

      throw new Error(
        message,
        { cause: error },
      );
    }

    throw new Error(
      error instanceof Error ? error.message : "An unexpected request error occurred.",
      { cause: error },
    );
  },
);
