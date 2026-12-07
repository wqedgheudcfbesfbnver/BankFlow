import { useEffect, useMemo, useState } from "react";

import { clearToken, fetchMe, getToken, login as apiLogin, register as apiRegister, setToken } from "../api.js";
import { AuthContext } from "./context.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("bankflow:unauthorized", handleUnauthorized);

    if (!getToken()) {
      return () => window.removeEventListener("bankflow:unauthorized", handleUnauthorized);
    }

    fetchMe()
      .then((response) => setUser(response.user))
      .catch(() => {
        clearToken();
        setUser(null);
      })
      .finally(() => setLoading(false));

    return () => window.removeEventListener("bankflow:unauthorized", handleUnauthorized);
  }, []);

  async function login(credentials) {
    const response = await apiLogin(credentials);
    setToken(response.token);
    setUser(response.user);
    return response.user;
  }

  async function register(details) {
    const response = await apiRegister(details);
    setToken(response.token);
    setUser(response.user);
    return response.user;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
