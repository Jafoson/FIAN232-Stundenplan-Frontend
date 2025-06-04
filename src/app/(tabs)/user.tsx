import {
  View,
  Text,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import TFButton from "../../components/buttons/TFButton";
import { useAuth } from "../../context/AuthContext";
import TFAppBar from "../../components/appBar/TFAppBar";
import IconButton from "../../components/buttons/iconButtons/IconButton";
import LogoutIcon from "../../assets/svgs/LogoutIcon";
import ThemeContext from "../../context/ThemeContext";
import { userAPI } from "../../api/userApi";
import { UserResponse } from "../../dto/response/userResponse";
import { useNotification } from "../../context/NotificationContext";
import { courseAPI } from "../../api/courseApi";
import { SimpleCourseResponse } from "../../dto/response/simpleCourseResponse";

export default function UserProfile() {
  const { colors } = useContext(ThemeContext);
  const { logout } = useAuth();
  const { showNotification } = useNotification();
  const [userData, setUserData] = useState<UserResponse | null>(null);
  const [courses, setCourses] = useState<SimpleCourseResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (userData?.courseIds && userData.courseIds.length > 0) {
      fetchCourses();
    }
  }, [userData]);

  const fetchUserData = async () => {
    try {
      setIsLoading(true);
      const response = await userAPI.getCurrentUser();
      setUserData(response.data);
    } catch (error) {
      showNotification("Fehler beim Laden der Benutzerinformationen", {
        type: "error",
      });
      console.error("Fehler beim Laden der Benutzerinformationen:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCourses = async () => {
    if (!userData?.courseIds) return;

    try {
      setIsLoadingCourses(true);
      const response = await courseAPI.getCoursesByIds(userData.courseIds);
      setCourses(response.data);
    } catch (error) {
      showNotification("Fehler beim Laden der Kurse", {
        type: "error",
      });
      console.error("Fehler beim Laden der Kurse:", error);
    } finally {
      setIsLoadingCourses(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUserData();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={{ paddingHorizontal: 16 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[colors.Primary]}
        />
      }
    >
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
          Benutzerinformationen
        </Text>
        <IconButton
          iconColor={colors.Error}
          icon={LogoutIcon}
          onPress={() => {
            logout();
          }}
        />
      </View>
      <View style={{ marginTop: 16, gap: 16 }}>
        {isLoading ? (
          <ActivityIndicator size="large" color={colors.Primary} />
        ) : userData ? (
          <>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 10,
                borderRadius: 10,
                backgroundColor: colors.SecondaryContainer,
                borderWidth: 1,
                borderColor: colors.OnSecondaryContainer,
                gap: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "100%",
                  height: 64,
                  width: 64,
                  backgroundColor: colors.OnSecondaryContainer,
                  padding: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 24,
                    color: colors.SecondaryContainer,
                    fontWeight: "bold",
                  }}
                >
                  {userData.name.charAt(0).toUpperCase()}
                  {userData.lastname.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "normal",
                    lineHeight: 22,
                    color: colors.OnSurface,
                  }}
                >
                  {userData.name}
                </Text>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "normal",
                    lineHeight: 26,
                    color: colors.OnSurface,
                    marginBottom: 8,
                  }}
                >
                  {userData.lastname}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: colors.OnSurfaceVariant,
                  }}
                >
                  {userData.email}
                </Text>
              </View>
            </View>

            <View>
              <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                Telefonnummer
              </Text>
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                {userData.telefonNummer}
              </Text>
            </View>
            <View>
              <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                Geburtsdatum
              </Text>
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                {new Date(userData.birthDate).toLocaleDateString("de-DE")}
              </Text>
            </View>
            <View>
              <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                Rolle
              </Text>
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                {userData.roles.map((role) => role).join(", ")}
              </Text>
            </View>
            <View>
              <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                Kurse
              </Text>
              {isLoadingCourses ? (
                <ActivityIndicator size="small" color={colors.Primary} />
              ) : courses.length > 0 ? (
                <View style={{ gap: 4 }}>
                  {courses.map((course) => (
                    <Text
                      key={course.id}
                      style={{ fontSize: 16, color: colors.Primary }}
                    >
                      {course.name}
                    </Text>
                  ))}
                </View>
              ) : (
                <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                  Keine Kurse vorhanden
                </Text>
              )}
            </View>
            {userData.address && (
              <View>
                <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                  Adresse
                </Text>
                <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                  {userData.address.street} {userData.address.houseNumber}
                </Text>
                <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                  {userData.address.postalCode} {userData.address.city}
                </Text>
              </View>
            )}
          </>
        ) : (
          <Text>Keine Benutzerinformationen verfügbar</Text>
        )}
      </View>
    </ScrollView>
  );
}
