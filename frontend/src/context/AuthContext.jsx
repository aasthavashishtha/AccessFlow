import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("accessflow_token");
    if (!token) { setReady(true); return; }
    api.get("/auth/me").then(({ data }) => {
      setUser(data.user);
      localStorage.setItem("accessflow_user", JSON.stringify(data.user));
    }).catch(() => {
      localStorage.removeItem("accessflow_token");
      localStorage.removeItem("accessflow_user");
    }).finally(() => setReady(true));
  }, []);
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("accessflow_token", data.token);
    localStorage.setItem("accessflow_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };
  const register = async (payload) => (await api.post("/auth/register", payload)).data;
  const logout = () => {
    localStorage.removeItem("accessflow_token");
    localStorage.removeItem("accessflow_user");
    setUser(null);
  };
  return <AuthContext.Provider value={{ user, ready, login, register, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
