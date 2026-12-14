import { useState } from "react";
import { AuthContext } from "./AuthContext";

const ACCESS_TOKEN_KEY = "access_token";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem(ACCESS_TOKEN_KEY)
  );

  const login = (newToken: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, newToken);
    setAccessToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    setAccessToken(null);
  };

  return (
    <AuthContext.Provider value={{ accessToken, isLoggedIn: Boolean(accessToken), login, logout }}>
      {children}
    </AuthContext.Provider>
  )
};

export default AuthProvider;