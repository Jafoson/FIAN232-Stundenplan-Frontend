import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserResponse } from "../dto/response/userResponse";
import { authAPI, withAuthRetry } from "./authApi";
import { ApiResponse } from "../dto/response/apiResponse";

export const userAPI = {
  getCurrentUser: async () => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.get<UserResponse>("/api/users/me", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response;
    });
  },
  getStudents: async () => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.get<UserResponse[]>("/api/users/students", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response;
    });
  },
  deleteUser: async (userId: string) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.delete(`/api/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response;
    });
  },
  getUserById: async (userId: number): Promise<ApiResponse<UserResponse>> => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.get<ApiResponse<UserResponse>>(`/api/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response.data;
    });
  },
  updateUser: async (id: string, user: UserResponse) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.put(`/api/users/${id}`, user, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });
      return response;
    });
  },
  createStudent: async (user: UserResponse) => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[userAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    return withAuthRetry(async (accessToken) => {
      const response = await axios.post(`/api/users/student`, user, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });
      return response;
    });
  },
};
