import { createContext } from "react";

interface iAuthContext {
  accessToken: string | null;
  isLoggedIn: boolean;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<iAuthContext | null>(null)