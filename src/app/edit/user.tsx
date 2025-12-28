import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useContext, useState, useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import ThemeContext from "../../context/ThemeContext";
import { UserResponse } from "../../dto/response/userResponse";
import { useNotification } from "../../context/NotificationContext";
import TFAppBar from "../../components/appBar/TFAppBar";
import TFButton from "../../components/buttons/TFButton";
import TFTextInput from "../../components/inputs/TextInput";
import DateInput from "../../components/inputs/DateInput";
import PopupMenu from "../../components/menus/PopupMenu";
import { SimpleCourseResponse } from "../../dto/response/simpleCourseResponse";
import { courseAPI } from "../../api/courseApi";
import AssistChip from "../../components/chips/AssistChip";
import IconButton from "../../components/buttons/iconButtons/IconButton";
import ClosedIcon from "../../assets/svgs/ClosedIcon";
import { userAPI } from "../../api/userApi";

export default function EditUser() {
  const { colors } = useContext(ThemeContext);
  const router = useRouter();
  const params = useLocalSearchParams();
  const { showNotification } = useNotification();

  const initialUserData: UserResponse = {
    id: params.id as string,
    name: params.name as string,
    lastname: params.lastname as string,
    email: params.email as string,
    telefonNummer: params.telefonNummer as string,
    birthDate: params.birthDate as string,
    courseIds: JSON.parse(params.courseIds as string),
    address: params.address
      ? JSON.parse(params.address as string)
      : { street: "", houseNumber: "", postalCode: "", city: "" },
    roles: JSON.parse(params.roles as string),
  };

  const [editedUser, setEditedUser] = useState<UserResponse>(initialUserData);
  const [isCoursePopupVisible, setIsCoursePopupVisible] = useState(false);
  const [courses, setCourses] = useState<SimpleCourseResponse[]>([]);
  const [allCourses, setAllCourses] = useState<SimpleCourseResponse[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [isLoadingAllCourses, setIsLoadingAllCourses] = useState(false);

  const loadCourses = async () => {
    if (editedUser.courseIds.length === 0) {
      setCourses([]);
      return;
    }

    setIsLoadingCourses(true);
    try {
      const response = await courseAPI.getCoursesByIds(editedUser.courseIds);
      setCourses(response.data);
    } catch (error) {
      console.error("Fehler beim Laden der Kurse:", error);
      showNotification("Fehler beim Laden der Kurse", { type: "error" });
    } finally {
      setIsLoadingCourses(false);
    }
  };

  const loadAllCourses = async () => {
    setIsLoadingAllCourses(true);
    try {
      const response = await courseAPI.getAllCourses();
      setAllCourses(response.data);
    } catch (error) {
      console.error("Fehler beim Laden aller Kurse:", error);
      showNotification("Fehler beim Laden aller Kurse", { type: "error" });
    } finally {
      setIsLoadingAllCourses(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, [editedUser.courseIds]);

  const handleSave = async () => {
    try {
      await userAPI.updateUser(editedUser.id, editedUser);
      showNotification("Benutzer erfolgreich gespeichert", { type: "success" });
      router.replace({ pathname: "/overview", params: { refresh: "1" } });
    } catch (error) {
      showNotification("Fehler beim Speichern des Benutzers", {
        type: "error",
      });
      console.error("Fehler beim Speichern des Benutzers:", error);
    }
  };

  const handleCourseSelect = (courseId: number) => {
    const currentCourseIds = editedUser.courseIds;
    const isSelected = currentCourseIds.includes(courseId);

    if (isSelected) {
      setEditedUser({
        ...editedUser,
        courseIds: currentCourseIds.filter((id) => id !== courseId),
      });
    } else {
      setEditedUser({
        ...editedUser,
        courseIds: [...currentCourseIds, courseId],
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.Background }}>
      <TFAppBar title="Benutzer bearbeiten" isBackButton={true} />
      <ScrollView
        style={{ padding: 16 }}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={{ gap: 16, paddingBottom: 32, flex: 1 }}>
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
                {editedUser.name.charAt(0).toUpperCase()}
                {editedUser.lastname.charAt(0).toUpperCase()}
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
                {editedUser.name}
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
                {editedUser.lastname}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.OnSurfaceVariant,
                }}
              >
                {editedUser.email}
              </Text>
            </View>
          </View>

          <TFTextInput
            title="Vorname"
            type="text"
            value={editedUser.name}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, name: text })
            }
          />

          <TFTextInput
            title="Nachname"
            type="text"
            value={editedUser.lastname}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, lastname: text })
            }
          />

          <TFTextInput
            title="E-Mail"
            type="text"
            value={editedUser.email}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, email: text })
            }
          />

          <TFTextInput
            title="Telefonnummer"
            type="telefon"
            value={editedUser.telefonNummer}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, telefonNummer: text })
            }
            placeholder="+49 123 456789"
          />

          <DateInput
            title="Geburtsdatum"
            value={editedUser.birthDate}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, birthDate: text })
            }
            placeholder="TT.MM.JJJJ"
          />

          <View>
            <Text
              style={{
                fontSize: 14,
                color: colors.OnSurfaceVariant,
                marginBottom: 8,
              }}
            >
              Kurse
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {isLoadingCourses ? (
                <ActivityIndicator size="small" color={colors.Primary} />
              ) : courses.length > 0 ? (
                <>
                  {courses.map((course) => (
                    <AssistChip
                      key={course.id}
                      type="outlined"
                      title={course.name}
                      onClick={() => handleCourseSelect(course.id)}
                      hasCloseButton={true}
                    />
                  ))}
                  <AssistChip
                    type="filled"
                    title="Kurse verwalten"
                    onClick={() => {
                      loadAllCourses();
                      setIsCoursePopupVisible(true);
                    }}
                  />
                </>
              ) : (
                <>
                  <AssistChip
                    type="filled"
                    title="Kurse hinzufügen"
                    onClick={() => {
                      loadAllCourses();
                      setIsCoursePopupVisible(true);
                    }}
                  />
                </>
              )}
            </View>
          </View>

          <TFTextInput
            title="Straße"
            type="text"
            value={editedUser.address.street}
            onChangeText={(text) =>
              setEditedUser({
                ...editedUser,
                address: { ...editedUser.address, street: text },
              })
            }
          />

          <TFTextInput
            title="Hausnummer"
            type="numeric"
            value={editedUser.address.houseNumber}
            onChangeText={(text) =>
              setEditedUser({
                ...editedUser,
                address: { ...editedUser.address, houseNumber: text },
              })
            }
          />

          <TFTextInput
            title="Postleitzahl"
            type="numeric"
            value={editedUser.address.postalCode}
            onChangeText={(text) =>
              setEditedUser({
                ...editedUser,
                address: { ...editedUser.address, postalCode: text },
              })
            }
          />

          <TFTextInput
            title="Stadt"
            type="text"
            value={editedUser.address.city}
            onChangeText={(text) =>
              setEditedUser({
                ...editedUser,
                address: { ...editedUser.address, city: text },
              })
            }
          />

          <TFButton title="Speichern" onPress={handleSave} />
        </View>
      </ScrollView>

      <PopupMenu
        visible={isCoursePopupVisible}
        onClose={() => setIsCoursePopupVisible(false)}
        title="Kurse verwalten"
      >
        {isLoadingAllCourses ? (
          <ActivityIndicator size="large" color={colors.Primary} />
        ) : allCourses.length > 0 ? (
          <FlatList
            data={allCourses}
            keyExtractor={(course) => course.id.toString()}
            style={{ marginBottom: 100 }}
            renderItem={({ item: course }) => {
              const isSelected = editedUser.courseIds.includes(course.id);
              return (
                <TouchableOpacity
                  onPress={() => handleCourseSelect(course.id)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    backgroundColor: isSelected
                      ? colors.SurfaceContainer
                      : "transparent",
                    borderWidth: 1,
                    borderColor: isSelected ? colors.Primary : colors.Outline,
                    marginBottom: 4,
                  }}
                >
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 18,
                      color: isSelected ? colors.Primary : colors.OnSurface,
                      fontWeight: isSelected ? "bold" : "normal",
                    }}
                  >
                    {course.name}
                  </Text>
                  {isSelected && (
                    <Text
                      style={{
                        fontSize: 20,
                        color: colors.Primary,
                        marginLeft: 8,
                      }}
                    >
                      ✓
                    </Text>
                  )}
                </TouchableOpacity>
              );
            }}
          />
        ) : (
          <Text
            style={{
              fontSize: 16,
              color: colors.OnSurfaceVariant,
              textAlign: "center",
            }}
          >
            Keine Kurse verfügbar
          </Text>
        )}
      </PopupMenu>
    </View>
  );
}
