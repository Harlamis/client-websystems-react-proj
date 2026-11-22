import { client } from "../api/httpClient";

interface LoginUserData {
  username?: string;
  email?: string;
  password?: string;
}

interface LoginResponse extends LoginUserData {
  accessToken?: string;
  user?: LoginUserData;
}

export const authRepository = {
  login: async (username: string, password: string) => {
    const { data } = await client.post<LoginResponse>("/auth/login", {
      username,
      password,
    });
    const profile = data.user ?? data;

    if (typeof data.accessToken !== "string" || data.accessToken.length === 0) {
      throw new Error("Login response did not include an access token.");
    }

    if (
      typeof profile.username !== "string" ||
      typeof profile.email !== "string"
    ) {
      throw new Error("Login response did not include valid profile data.");
    }

    return {
      accessToken: data.accessToken,
      user: {
        username: profile.username,
        email: profile.email,
        password: profile.password ?? "",
      },
    };
  },
};
