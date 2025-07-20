import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginRequest } from "../services/AuthService";

interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem("access_token");
      if (token) {
        setUser({ token });
      }
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await loginRequest(email, password);

      const token = response.data.access_token;
      const refreshToken = response.data.refresh_token;

      await AsyncStorage.setItem("access_token", token);
      await AsyncStorage.setItem("refresh_token", refreshToken);
      setUser({ token });
    } catch (err: any) {
      throw err;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("access_token");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
