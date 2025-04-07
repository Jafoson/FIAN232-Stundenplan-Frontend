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
     const baseURL = axios.defaults.baseURL;
     console.log("ABASEURL", baseURL);
      const response = await axios.post<LoginResponse>("/api/auth/login", credentials);
      return response; // Gibt die LoginResponse direkt zurück
  },

  refresh: async (credentials: RefreshRequest) => {
    console.log(AsyncStorage.getItem("baseURL"));
    const response = await axios.post<RefreshResponse>("/api/auth/refresh", credentials)
    return response;
  },
  

};

