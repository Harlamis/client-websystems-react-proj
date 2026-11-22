import { createContext } from "react";
import type { IUser } from "../types/IUser";

interface IAuthContextType {
  isAuthenticated: boolean;
  login: (inputUser: Omit<IUser, "email">) => Promise<void>;
  logout: () => void;
  user: IUser | null;
}
export const AuthContext = createContext<IAuthContextType | null>(null);
