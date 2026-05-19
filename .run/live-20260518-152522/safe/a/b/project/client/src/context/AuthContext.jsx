import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/http";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("legalAidToken"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("legalAidUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const loadProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/user/profile");
        setUser(data.user);
        localStorage.setItem("legalAidUser", JSON.stringify(data.user));
      } catch (error) {
        localStorage.removeItem("legalAidToken");
        localStorage.removeItem("legalAidUser");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [token]);

  const persistAuth = (data) => {
    localStorage.setItem("legalAidToken", data.token);
    localStorage.setItem("legalAidUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    persistAuth(data);
    return data;
  };

  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    persistAuth(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("legalAidToken");
    localStorage.removeItem("legalAidUser");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      signup,
      logout
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
