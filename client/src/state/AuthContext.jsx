import { createContext, useContext, useEffect, useState } from "react";
import { api, restoreAuthSession, setAuthSession } from "../lib/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restoreAuthSession();
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (payload, mode = "login") => {
    const response = await api.post(`/auth/${mode}`, payload);
    setAuthSession(response.data);
    setUser(response.data.user);
    localStorage.setItem("user", JSON.stringify(response.data.user));
  };

  const logout = async () => {
    await api.post("/auth/logout");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("csrfToken");
    localStorage.removeItem("user");
    delete api.defaults.headers.common.Authorization;
    delete api.defaults.headers.common["x-csrf-token"];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
