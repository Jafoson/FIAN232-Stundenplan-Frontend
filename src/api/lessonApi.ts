import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UpdateLessonDTO } from "../dto/request/updateLessonDTO";
import { authAPI, withAuthRetry } from "./authApi";

export const lessonAPI = {
  // ... andere Endpunkte ...

  updateLesson: async (id: number, lesson: UpdateLessonDTO) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[lessonAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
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
    });
  },
}; 