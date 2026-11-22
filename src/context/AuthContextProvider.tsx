import { useLocalStorage } from "../hooks/useLocalStorage";
import { useCallback, useEffect } from "react";
import type { IUser } from "../types/IUser";
import { authRepository } from "../repository/authRepository";
import { AuthContext } from "./AuthContext";
export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [accessToken, setAccessToken] = useLocalStorage<string | null>(
    "access_token",
    null,
  );
  const [user, setUser] = useLocalStorage<IUser | null>("user", null);
  const isAuthenticated = !!accessToken;

  const logout = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, [setAccessToken, setUser]);

  const login = async (inputUser: Omit<IUser, "email">) => {
    const { user, accessToken } = await authRepository.login(
      inputUser.username,
      inputUser.password,
    );
    setAccessToken(accessToken);
    setUser(user);
  };
  useEffect(() => {
    window.addEventListener("auth:logout", logout);
    return () => {
      window.removeEventListener("auth:logout", logout);
    };
  }, [logout]);

  const value = {
    isAuthenticated,
    login,
    logout,
    user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
