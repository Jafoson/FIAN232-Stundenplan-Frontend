import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { ScheduleResponseDTO } from "../dto/response/ScheduleDTO";
import { authAPI } from "./authApi";

interface ScheduleRequestDTO {
    startWeek: number;
    endWeek: number;
    year: number;
}

// Zentrale scheduleAPI-Exportstruktur
export const scheduleAPI = {
  // Authentifizierungsfunktionen
  getSchedule: async (request: ScheduleRequestDTO) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      // Validiere die Wochenangaben
      if (request.startWeek < 1 || request.startWeek > 52 || 
          request.endWeek < 1 || request.endWeek > 52) {
        throw new Error("Ungültige Wochenangaben");
      }

      try {
        // Stelle sicher, dass die Wochen im gleichen Jahr sind
        if (request.startWeek > request.endWeek) {
          // Wenn wir über das Jahresende gehen, müssen wir zwei Anfragen machen
          const response1 = await axios.get<ScheduleResponseDTO>("/api/schedule/lessons/get/assigned/week/range", {
            params: {
              startWeek: request.startWeek,
              endWeek: 52,
              year: request.year
            },
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          });

          const response2 = await axios.get<ScheduleResponseDTO>("/api/schedule/lessons/get/assigned/week/range", {
            params: {
              startWeek: 1,
              endWeek: request.endWeek,
              year: request.year + 1
            },
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          });

          // Kombiniere die Ergebnisse
          return {
            data: [...response1.data, ...response2.data]
          };
        }

        // Normale Anfrage für Wochen im gleichen Jahr
        const response = await axios.get<ScheduleResponseDTO>("/api/schedule/lessons/get/assigned/week/range", {
          params: request,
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
            const retryResponse = await axios.get<ScheduleResponseDTO>("/api/schedule/lessons/get/assigned/week/range", {
              params: request,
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
      console.error("Fehler beim Abrufen des Stundenplans:", error);
      throw error;
    }
  },

  cancelLesson: async (lessonId: number) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }

      try {
        const response = await axios.put(`/api/schedule/lessons/cancel/${lessonId}`, {}, {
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
            const retryResponse = await axios.put(`/api/schedule/lessons/cancel/${lessonId}`, {}, {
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
      console.error("Fehler beim Absagen der Unterrichtsstunde:", error);
      throw error;
    }
  }

};
