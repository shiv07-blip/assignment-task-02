import React, { createContext, useContext, useMemo, useState } from 'react';
import { clearToken, clearUser, getToken, getUser, saveToken, saveUser } from '../utils/storage';

export interface AuthUser {
  id: string;
  username?: string | null;
  email?: string | null;
  [key: string]: any;
}

interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [token, setToken] = useState<string | null>(getToken());
  const [user, setUser] = useState<AuthUser | null>(getUser<AuthUser>());

  const setAuth = (jwt: string, userData: AuthUser) => {
    setToken(jwt);
    setUser(userData);
    saveToken(jwt);
    saveUser(userData);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    clearToken();
    clearUser();
  };

  const value = useMemo(() => ({ token, user, setAuth, logout }), [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}