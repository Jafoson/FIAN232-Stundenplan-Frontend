import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserResponse } from "../dto/response/userResponse";
import { authAPI } from "./authApi";
import { ApiResponse } from "../dto/response/apiResponse";

export const userAPI = {
  getCurrentUser: async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.get<UserResponse>("/api/users/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
        
        return response;
      } catch (error: any) {
        // Wenn der Access Token abgelaufen ist (401)
        if (error.response?.status === 401) {
          try {
            // Versuche den Token zu aktualisieren
            const refreshResponse = await authAPI.refresh({ refreshToken });
            const newAccessToken = refreshResponse.data.accessToken;
            
            // Speichere den neuen Access Token
            await AsyncStorage.setItem("accessToken", newAccessToken);
            
            // Wiederhole die ursprüngliche Anfrage mit dem neuen Token
            const retryResponse = await axios.get<UserResponse>("/api/users/me", {
              headers: {
                Authorization: `Bearer ${newAccessToken}`
              }
            });
            
            return retryResponse;
          } catch (refreshError) {
            // Wenn der Refresh fehlschlägt, lösche die Tokens und werfe einen Fehler
            await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
            throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
          }
        }
        throw error;
      }
    } catch (error) {
      console.error("Fehler beim Abrufen der Benutzerinformationen:", error);
      throw error;
    }
  },
  getStudents: async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.get<UserResponse[]>("/api/users/students", {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
        
        return response;
      } catch (error: any) {
        // Wenn der Access Token abgelaufen ist (401)
        if (error.response?.status === 401) {
          try {
            // Versuche den Token zu aktualisieren
            const refreshResponse = await authAPI.refresh({ refreshToken });
            const newAccessToken = refreshResponse.data.accessToken;
            
            // Speichere den neuen Access Token
            await AsyncStorage.setItem("accessToken", newAccessToken);
            
            // Wiederhole die ursprüngliche Anfrage mit dem neuen Token
            const retryResponse = await axios.get<UserResponse[]>("/api/users/students", {
              headers: {
                Authorization: `Bearer ${newAccessToken}`
              }
            });
            
            return retryResponse;
          } catch (refreshError) {
            // Wenn der Refresh fehlschlägt, lösche die Tokens und werfe einen Fehler
            await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
            throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
          }
        }
        throw error;
      }
    } catch (error) {
      console.error("Fehler beim Abrufen der Benutzerinformationen:", error);
      throw error;
    }
  },
  deleteUser: async (userId: string) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.delete(`/api/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
        
        return response;
      } catch (error: any) {
        // Wenn der Access Token abgelaufen ist (401)
        if (error.response?.status === 401) {
          try {
            // Versuche den Token zu aktualisieren
            const refreshResponse = await authAPI.refresh({ refreshToken });
            const newAccessToken = refreshResponse.data.accessToken;
            
            // Speichere den neuen Access Token
            await AsyncStorage.setItem("accessToken", newAccessToken);
            
            // Wiederhole die ursprüngliche Anfrage mit dem neuen Token
            const retryResponse = await axios.delete(`/api/users/${userId}`, {
              headers: {
                Authorization: `Bearer ${newAccessToken}`
              }
            });
            
            return retryResponse;
          } catch (refreshError) {
            // Wenn der Refresh fehlschlägt, lösche die Tokens und werfe einen Fehler
            await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
            throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
          }
        }
        throw error;
      }
    } catch (error) {
      console.error("Fehler beim Löschen des Benutzers:", error);
      throw error;
    }
  },
  getUserById: async (userId: number): Promise<ApiResponse<UserResponse>> => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");

      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.get<ApiResponse<UserResponse>>(`/api/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
        
        return response.data;
      } catch (error: any) {
        // Wenn der Access Token abgelaufen ist (401)
        if (error.response?.status === 401) {
          try {
            // Versuche den Token zu aktualisieren
            const refreshResponse = await authAPI.refresh({ refreshToken });
            const newAccessToken = refreshResponse.data.accessToken;
            
            // Speichere den neuen Access Token
            await AsyncStorage.setItem("accessToken", newAccessToken);
            
            // Wiederhole die ursprüngliche Anfrage mit dem neuen Token
            const retryResponse = await axios.get<ApiResponse<UserResponse>>(`/api/users/${userId}`, {
              headers: {
                Authorization: `Bearer ${newAccessToken}`
              }
            });
            
            return retryResponse.data;
          } catch (refreshError) {
            // Wenn der Refresh fehlschlägt, lösche die Tokens und werfe einen Fehler
            await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
            throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
          }
        }
        throw error;
      }
    } catch (error) {
      console.error("Fehler beim Abrufen des Benutzers:", error);
      throw error;
    }
  },
  updateUser: async (id: string, user: UserResponse) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }
      try {
        const response = await axios.put(`/api/users/${id}`, user, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });
        return response;
      } catch (error: any) {
        if (error.response?.status === 401) {
          try {
            const refreshResponse = await authAPI.refresh({ refreshToken });
            const newAccessToken = refreshResponse.data.accessToken;
            await AsyncStorage.setItem("accessToken", newAccessToken);
            const retryResponse = await axios.put(`/api/users/${id}`, user, {
              headers: {
                Authorization: `Bearer ${newAccessToken}`,
                "Content-Type": "application/json",
              },
            });
            return retryResponse;
          } catch (refreshError) {
            await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
            throw new Error("Sitzung abgelaufen. Bitte erneut anmelden.");
          }
        }
        throw error;
      }
    } catch (error) {
      console.error("Fehler beim Aktualisieren des Benutzers:", error);
      throw error;
    }
  },
};
