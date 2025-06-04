import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { ScheduleResponseDTO } from "../dto/response/ScheduleDTO";
import { authAPI, withAuthRetry } from "./authApi";

interface ScheduleRequestDTO {
    startWeek: number;
    endWeek: number;
    year: number;
}

// Zentrale scheduleAPI-Exportstruktur
export const scheduleAPI = {
  // Authentifizierungsfunktionen
  getSchedule: async (request: ScheduleRequestDTO) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[scheduleAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    // Validiere die Wochenangaben
    if (request.startWeek < 1 || request.startWeek > 52 || 
        request.endWeek < 1 || request.endWeek > 52) {
      throw new Error("Ungültige Wochenangaben");
    }
    return withAuthRetry(async (accessToken) => {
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
    });
  },

  cancelLesson: async (lessonId: number) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[scheduleAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.put(`/api/schedule/lessons/cancel/${lessonId}`, {}, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      return response;
    });
  }
};
