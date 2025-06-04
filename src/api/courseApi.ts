import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SimpleCourseResponse } from "../dto/response/simpleCourseResponse";
import { authAPI } from "./authApi";

export const courseAPI = {
  getCoursesByIds: async (ids: number[]) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/by-ids", {
          params: {
            ids: ids.join(",")
          },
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
            const retryResponse = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/by-ids", {
              params: {
                ids: ids.join(",")
              },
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
      console.error("Fehler beim Abrufen der Kurse:", error);
      throw error;
    }
  },

  getAllCourses: async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/all", {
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
            const retryResponse = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/all", {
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
      console.error("Fehler beim Abrufen aller Kurse:", error);
      throw error;
    }
  }
};
