import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getStoredAuth, setStoredAuth } from "../api/apiClient";
import * as authApi from "../api/authApi";

const AuthContext = createContext(null);

// Wraps the whole app. Holds the logged-in account (user | recruiter | admin),
// keeps it in sync with localStorage so a page refresh doesn't log anyone out,
// and exposes login/register/logout helpers used across the new auth pages.
export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null); // { token, role, account }
  const [loading, setLoading] = useState(true);

  const applyAuth = useCallback((token, role, account) => {
    const next = { token, role, account };
    setAuth(next);
    setStoredAuth(next);
  }, []);

  const logout = useCallback(() => {
    setAuth(null);
    setStoredAuth(null);
  }, []);

  // On mount: restore session from localStorage and verify the token is
  // still valid against the backend.
  useEffect(() => {
    const stored = getStoredAuth();
    if (!stored?.token) {
      setLoading(false);
      return;
    }
    setAuth(stored);
    authApi
      .fetchMe()
      .then((res) => {
        applyAuth(stored.token, res.role, res.account);
      })
      .catch(() => {
        logout();
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (email, password) => {
    const res = await authApi.loginUser({ email, password });
    applyAuth(res.token, res.role, res.user);
    return res;
  };

  const register = async ({ name, email, password, confirmPassword }) => {
    const res = await authApi.registerUser({ name, email, password, confirmPassword });
    applyAuth(res.token, res.role, res.user);
    return res;
  };

  const recruiterLogin = async (email, password) => {
    const res = await authApi.loginRecruiter({ email, password });
    applyAuth(res.token, res.role, res.recruiter);
    return res;
  };

  const recruiterRegister = async (payload) => {
    const res = await authApi.registerRecruiter(payload);
    applyAuth(res.token, res.role, res.recruiter);
    return res;
  };

  const adminLogin = async (email, password) => {
    const res = await authApi.loginAdmin({ email, password });
    applyAuth(res.token, res.role, res.admin);
    return res;
  };

  const updateAccount = (account) => {
    setAuth((prev) => {
      const next = { ...prev, account };
      setStoredAuth(next);
      return next;
    });
  };

  const value = {
    token: auth?.token || null,
    role: auth?.role || null,
    account: auth?.account || null,
    isAuthenticated: !!auth?.token,
    loading,
    login,
    register,
    recruiterLogin,
    recruiterRegister,
    adminLogin,
    logout,
    updateAccount,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};

export default AuthContext;
