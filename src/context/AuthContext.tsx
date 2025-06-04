import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { AxiosResponse } from "axios";
import { LoginResponse } from "../dto/response/loginResponse";
import { authAPI } from "../api/authApi";
import { router } from "expo-router";

interface AuthContextType {
  isAuthenticated: boolean;
  accessToken: string | null;
  login: (
    mail: string,
    password: string,
    store: boolean
  ) => Promise<AxiosResponse<LoginResponse>>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  refresh: () => Promise<boolean>;
  getUserRole: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      "useAuth muss innerhalb eines AuthProviders verwendet werden"
    );
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const getUserRole = () => {
    if (!accessToken) return null;
    try {
      const base64Url = accessToken.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map(function (c) {
            return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join("")
      );
      const payload = JSON.parse(jsonPayload);
      return payload.role || null;
    } catch (error) {
      console.error("Fehler beim Dekodieren des Tokens:", error);
      return null;
    }
  };

  const login = async (mail: string, password: string, store: boolean) => {
    console.log("login");
    const response = await authAPI.login({
      mail: mail.toLowerCase(),
      password: password,
    });
    if (response.status === 200) {
      if (store) {
        await AsyncStorage.setItem("accessToken", response.data.accessToken);
        await AsyncStorage.setItem("refreshToken", response.data.refreshToken);
      }
      setAccessToken(response.data.accessToken);
      setRefreshToken(response.data.refreshToken);
      setIsAuthenticated(true);
    }

    return response;
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("accessToken");
      await AsyncStorage.removeItem("refreshToken");
      setAccessToken(null);
      setRefreshToken(null);
      setIsAuthenticated(false);
      router.replace("/");
    } catch (error) {
      setAccessToken(null);
      setRefreshToken(null);
      setIsAuthenticated(false);
      console.error("Fehler beim Löschen der Auth-Tokens:", error);
      throw error;
    }
  };

  const checkAuth = async () => {
    try {
      const storedRefreshToken = await AsyncStorage.getItem("refreshToken");
      const baseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = baseURL || "";

      if (storedRefreshToken) {
        const response = await authAPI.refresh({
          refreshToken: storedRefreshToken,
        });
        if (response.status === 200) {
          setAccessToken(response.data.accessToken);
          setRefreshToken(storedRefreshToken);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          await AsyncStorage.removeItem("refreshToken");
        }
      }
    } catch (error) {
      console.error("Fehler beim Prüfen der Auth-Tokens:", error);
      setIsAuthenticated(false);
      setAccessToken(null);
      setRefreshToken(null);
    }
  };

  const refresh = async () => {
    if (!refreshToken) {
      await AsyncStorage.removeItem("refreshToken");
      await AsyncStorage.removeItem("accessToken");
      setAccessToken(null);
      setRefreshToken(null);
      setIsAuthenticated(false);
      return false;
    }
    const response = await authAPI.refresh({
      refreshToken: refreshToken,
    });
    if (response.status === 200) {
      setAccessToken(response.data.accessToken);
      setIsAuthenticated(true);
      return true;
    }
    await AsyncStorage.removeItem("refreshToken");
    await AsyncStorage.removeItem("accessToken");
    setAccessToken(null);
    setRefreshToken(null);
    setIsAuthenticated(false);
    return false;
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        accessToken,
        login,
        logout,
        checkAuth,
        refresh,
        getUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
