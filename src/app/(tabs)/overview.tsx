import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import IconButton from "../../components/buttons/iconButtons/IconButton";
import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";
import LogoutIcon from "../../assets/svgs/LogoutIcon";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";
import { UserResponse } from "../../dto/response/userResponse";
import { userAPI } from "../../api/userApi";
import OverviewListItem from "../../components/List/OverviewListItem";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function start() {
  const { colors } = useContext(ThemeContext);
  const { showNotification } = useNotification();
  const router = useRouter();
  const [students, setStudents] = useState<UserResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setIsLoading(true);
      const response = await userAPI.getStudents();
      // Sortiere die Schüler nach Nachnamen
      const sortedStudents = response.data.sort((a, b) =>
        a.lastname.localeCompare(b.lastname, "de")
      );
      setStudents(sortedStudents);
    } catch (error) {
      showNotification("Fehler beim Laden der Benutzerinformationen", {
        type: "error",
      });
      console.error("Fehler beim Laden der Benutzerinformationen:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUserData();
    setRefreshing(false);
  };

  return (
    <View style={{ paddingHorizontal: 16, flex: 1 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{ fontSize: 24, fontWeight: "500", color: colors.OnSurface }}
        >
          Schülerliste
        </Text>
      </View>
      <FlatList
        style={{ paddingBottom: 64 }}
        data={students}
        renderItem={({ item }) => (
          <OverviewListItem {...item} onRefresh={fetchUserData} />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.Primary]}
          />
        }
      />
      {/* Extended FAB */}
      <View style={{ position: "absolute", right: 24, bottom: 32 }}>
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: colors.PrimaryContainer,
            borderRadius: 10,
            paddingHorizontal: 20,
            paddingVertical: 14,
            elevation: 4,
            shadowColor: colors.Shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
          }}
          onPress={() => router.push("/add/user")}
          activeOpacity={0.85}
        >
          <MaterialIcons
            name="person-add"
            size={24}
            color={colors.OnPrimaryContainer}
          />
          <Text
            style={{
              color: colors.OnPrimaryContainer,
              fontSize: 16,
              fontWeight: "bold",
              marginLeft: 8,
            }}
          >
            Erstelle
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
