import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SimpleCourseResponse } from "../dto/response/simpleCourseResponse";
import { authAPI, withAuthRetry } from "./authApi";

export const courseAPI = {
  getCoursesByIds: async (ids: number[]) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[courseAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/by-ids", {
        params: {
          ids: ids.join(",")
        },
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      return response;
    });
  },

  getAllCourses: async () => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[courseAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.get<SimpleCourseResponse[]>("/api/schedule/courses/get/all", {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      return response;
    });
  }
};
