import { View, Text, Pressable, Alert } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { UserResponse } from "../../dto/response/userResponse";
import ThemeContext from "../../context/ThemeContext";
import { useModal } from "../../context/ModalContext";
import IconButton from "../buttons/iconButtons/IconButton";
import ClosedIcon from "../../assets/svgs/ClosedIcon";
import { useAuth } from "../../context/AuthContext";
import AssistChip from "../chips/AssistChip";
import { userAPI } from "../../api/userApi";
import { useNotification } from "../../context/NotificationContext";
import { courseAPI } from "../../api/courseApi";
import { SimpleCourseResponse } from "../../dto/response/simpleCourseResponse";
import { useRouter } from "expo-router";

interface OverviewListItemProps extends UserResponse {
  onRefresh?: () => void;
}

export default function OverviewListItem({
  id,
  name,
  lastname,
  email,
  telefonNummer,
  birthDate,
  address,
  courseIds,
  roles,
  onRefresh,
}: OverviewListItemProps) {
  const { colors } = useContext(ThemeContext);
  const { openModal, closeModal } = useModal();
  const { getUserRole } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();
  const [courses, setCourses] = useState<SimpleCourseResponse[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);

  useEffect(() => {
    const loadCourses = async () => {
      // Prüfe ob courseIds existiert und ein Array ist
      if (!courseIds || !Array.isArray(courseIds)) {
        setCourses([]);
        return;
      }

      // Prüfe ob gültige IDs vorhanden sind
      const validIds = courseIds.filter(
        (id) => typeof id === "number" && !isNaN(id)
      );
      if (validIds.length === 0) {
        setCourses([]);
        return;
      }

      // Nur wenn gültige IDs vorhanden sind, API aufrufen
      try {
        setIsLoadingCourses(true);
        const response = await courseAPI.getCoursesByIds(validIds);
        setCourses(response.data);
      } catch (error) {
        console.error("Fehler beim Laden der Kurse:", error);
        showNotification("Fehler beim Laden der Kurse", {
          type: "error",
        });
        setCourses([]);
      } finally {
        setIsLoadingCourses(false);
      }
    };

    loadCourses();
  }, [courseIds]);

  const handlePress = () => {
    const userRole = getUserRole();
    if (userRole !== "TEACHER" && userRole !== "ADMIN") {
      return;
    }

    openModal(
      <View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <IconButton
            icon={ClosedIcon}
            onPress={closeModal}
            iconSize={32}
            iconColor={colors.OnSurface}
          />

          <View style={{ width: 32 }} />
        </View>

        <View style={{ gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "100%",
              backgroundColor: colors.PrimaryContainer,
              marginTop: 8,
              padding: 10,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: colors.OnPrimaryContainer,
              gap: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                height: 64,
                width: 64,
                borderRadius: "100%",
                justifyContent: "center",
                backgroundColor: colors.OnPrimaryContainer,
              }}
            >
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: colors.PrimaryContainer,
                }}
              >
                {lastname.charAt(0).toUpperCase()}
                {name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "medium",
                  lineHeight: 20,
                  color: colors.OnPrimaryContainer,
                }}
              >
                {lastname}
              </Text>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "medium",
                  lineHeight: 28,
                  color: colors.OnPrimaryContainer,
                }}
              >
                {name}
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "regular",
                    lineHeight: 16,
                    color: colors.OnPrimaryContainer,
                  }}
                >
                  {email}
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{ flexDirection: "row", gap: 10, justifyContent: "center" }}
          >
            <AssistChip title="Bearbeiten" onClick={handleEdit} type="filled" />
            <AssistChip
              title="Löschen"
              onClick={handleDelete}
              backgroundColors={colors.Error}
              textColor={colors.OnError}
              type="filled"
            />
          </View>
          <View>
            <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
              Kurse
            </Text>
            {isLoadingCourses ? (
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                Lade Kurse...
              </Text>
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
          <View>
            <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
              Telefonnummer
            </Text>
            <Text style={{ fontSize: 16, color: colors.OnSurface }}>
              {telefonNummer}
            </Text>
          </View>

          <View>
            <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
              Geburtsdatum
            </Text>
            <Text style={{ fontSize: 16, color: colors.OnSurface }}>
              {new Date(birthDate).toLocaleDateString("de-DE")}
            </Text>
          </View>

          {address && (
            <View>
              <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
                Adresse
              </Text>
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                {address.street} {address.houseNumber}
              </Text>
              <Text style={{ fontSize: 16, color: colors.OnSurface }}>
                {address.postalCode} {address.city}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  const handleDelete = async () => {
    Alert.alert(
      "Benutzer löschen",
      `Möchten Sie ${name} ${lastname} wirklich löschen?`,
      [
        {
          text: "Abbrechen",
          style: "cancel",
        },
        {
          text: "Löschen",
          style: "destructive",
          onPress: async () => {
            try {
              await userAPI.deleteUser(id);
              closeModal();
              showNotification("Benutzer erfolgreich gelöscht", {
                type: "success",
              });
              if (onRefresh) {
                onRefresh();
              }
            } catch (error) {
              showNotification("Fehler beim Löschen des Benutzers", {
                type: "error",
              });
              console.error("Fehler beim Löschen des Benutzers:", error);
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    closeModal();
    router.push({
      pathname: "/edit/user",
      params: {
        id,
        name,
        lastname,
        email,
        telefonNummer,
        birthDate,
        courseIds: JSON.stringify(courseIds),
        address: address ? JSON.stringify(address) : null,
        roles: JSON.stringify(roles),
      },
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        {
          paddingVertical: 5,
          gap: 10,
          flexDirection: "row",
          alignItems: "center",
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View
        style={{
          backgroundColor: colors.SecondaryContainer,
          height: 48,
          width: 48,
          borderRadius: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: colors.OnSecondaryContainer,
          }}
        >
          {lastname.charAt(0).toUpperCase()}
          {name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View>
        <Text
          style={{ fontSize: 16, fontWeight: "bold", color: colors.OnSurface }}
        >
          {lastname} {name}
        </Text>
        <Text style={{ fontSize: 14, color: colors.OnSurfaceVariant }}>
          {email}
        </Text>
      </View>
    </Pressable>
  );
}
