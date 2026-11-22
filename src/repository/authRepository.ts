import { client } from "../api/httpClient";
export const authRepository = {
  login: async (username: string, password: string) => {
    const { data } = await client.post("/auth/login", {
      username,
      password,
    });
    return { accessToken: data.accessToken, user: data.user };
  },
};
