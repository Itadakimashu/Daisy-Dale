import { useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = (userData) => {
    setUser(userData);
  };
  const logout = () => {
    setUser(null);
  };
  const authData = { user, login, logout };
  return <AuthContext value={authData}>{children}</AuthContext>;
};
