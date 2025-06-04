import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UpdateLessonDTO } from "../dto/request/updateLessonDTO";
import { authAPI } from "./authApi";

export const lessonAPI = {
  // ... andere Endpunkte ...

  updateLesson: async (id: number, lesson: UpdateLessonDTO) => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const refreshToken = await AsyncStorage.getItem("refreshToken");
      if (!accessToken || !refreshToken) {
        throw new Error("Keine Authentifizierungstokens vorhanden");
      }
      try {
        console.log("Request-Details:", {
          url: `/api/schedule/lessons/update/${id}`,
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: lesson,
        });
        const response = await axios.put(`/api/schedule/lessons/update/${id}`, lesson, {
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
            const retryResponse = await axios.put(`/api/schedule/lessons/update/${id}`, lesson, {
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
      console.error("Fehler beim Aktualisieren der Unterrichtsstunde:", error);
      throw error;
    }
  },
}; 