import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { LoginRequest } from "../dto/request/loginRequest";
import { LoginResponse } from "../dto/response/loginResponse";
import { RefreshResponse } from "../dto/response/refreshResponse";
import { RefreshRequest } from "../dto/request/refreshRequest";



// Zentrale authAPI-Exportstruktur
export const authAPI = {
  // Authentifizierungsfunktionen
  login: async (credentials: LoginRequest) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[authAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    const baseURL = axios.defaults.baseURL;
    console.log("[authAPI] Login-Request an:", baseURL + "/api/auth/login");
    console.log("[authAPI] Login-Body:", credentials);
    try {
      const response = await axios.post<LoginResponse>("/api/auth/login", credentials);
      console.log("[authAPI] Login-Response:", response.status, response.data);
      return response; // Gibt die LoginResponse direkt zurück
    } catch (error: any) {
      console.log("[authAPI] Login-Fehler:", error?.message, error?.response?.data);
      throw error;
    }
  },

  refresh: async (credentials: RefreshRequest) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[authAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    const baseURL = axios.defaults.baseURL;
    console.log("[authAPI] Refresh-Request an:", baseURL + "/api/auth/refresh");
    try {
      const response = await axios.post<RefreshResponse>("/api/auth/refresh", credentials);
      console.log("[authAPI] Refresh-Response:", response.status, response.data);
      return response;
    } catch (error: any) {
      console.log("[authAPI] Refresh-Fehler:", error?.message, error?.response?.data);
      throw error;
    }
  },
  

};

export async function withAuthRetry<T>(requestFn: (accessToken: string) => Promise<T>): Promise<T> {
  const accessToken = await AsyncStorage.getItem("accessToken");
  const refreshToken = await AsyncStorage.getItem("refreshToken");
  if (!accessToken || !refreshToken) throw new Error("Keine Authentifizierungstokens vorhanden");

  try {
    return await requestFn(accessToken);
  } catch (error: any) {
    try {
      const refreshResponse = await authAPI.refresh({ refreshToken });
      const newAccessToken = refreshResponse.data.accessToken;
      await AsyncStorage.setItem("accessToken", newAccessToken);
      return await requestFn(newAccessToken);
    } catch (refreshError) {
      await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
      throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
    }
  }
}

