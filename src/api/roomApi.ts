import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export interface RoomDTO {
  id: number;
  location: string;
}

export const roomAPI = {
  getAllRooms: async (): Promise<RoomDTO[]> => {
    if (!axios.defaults.baseURL) {
      const storedBaseURL = await AsyncStorage.getItem("baseURL");
      axios.defaults.baseURL = storedBaseURL || "";
      console.log("[roomAPI] Base-URL nachgeladen:", axios.defaults.baseURL);
    }
    const baseURL = axios.defaults.baseURL;
    const accessToken = await AsyncStorage.getItem("accessToken");
    console.log("[roomAPI] GET an:", baseURL + "/api/rooms/get/all");
    try {
      const response = await axios.get<RoomDTO[]>("/api/rooms/get/all", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      console.log("[roomAPI] Response:", response.status, response.data);
      return response.data;
    } catch (error: any) {
      console.log("[roomAPI] Fehler:", error?.message, error?.response?.data);
      throw error;
    }
  },
}; 