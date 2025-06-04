import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  FlatList,
} from "react-native";
import React, { useContext, useLayoutEffect, useRef, useState } from "react";
import { ScheduleDayItemProps } from "./ScheduleDayList";
import NextIcon from "../../../assets/svgs/NextIcon";
import ThemeContext from "../../../context/ThemeContext";
import TeacherIcon from "../../../assets/svgs/TeacherIcon";
import DoorIcon from "../../../assets/svgs/DoorIcon";
import { calculateTimeDifference } from "../../../utils/date";
import { ScheduleItemDTO } from "../../../dto/response/ScheduleDTO";
import Svg, { Path } from "react-native-svg";
import { useModal } from "../../../context/ModalContext";
import TFButton from "../../buttons/TFButton";
import IconButton from "../../buttons/iconButtons/IconButton";
import ClosedIcon from "../../../assets/svgs/ClosedIcon";
import AssistChip from "../../chips/AssistChip";
import { useAuth } from "../../../context/AuthContext";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import EditIcon from "../../../assets/svgs/EditIcon";
import { scheduleAPI } from "../../../api/scheduleApi";
import { useNotification } from "../../../context/NotificationContext";
import { useDateContext } from "../../../context/DateContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import { lessonAPI } from "../../../api/lessonApi";
import { usePopup } from "../../../context/PopupContext";
import DateInput from "../../inputs/DateInput";
import { roomAPI, RoomDTO } from "../../../api/roomApi";

interface IScheduleDayItem {
  item: ScheduleItemDTO;
  onPress?: () => void;
  onRefresh?: () => void;
}

const CancelXIcon = ({ size, color }: { size: number; color: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 6L6 18M6 6L18 18"
      stroke={color}
      strokeWidth={0.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ScheduleDayItem = ({ item, onPress, onRefresh }: IScheduleDayItem) => {
  const { showNotification } = useNotification();
  const { openModal, closeModal } = useModal();
  const { getUserRole } = useAuth();
  const { colors } = useContext(ThemeContext);
  const { refreshSchedule } = useDateContext();
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [showMovePopup, setShowMovePopup] = useState(false);
  const [moveDate, setMoveDate] = useState<Date>(new Date(item.startdate));
  const [moveStart, setMoveStart] = useState<Date>(new Date(item.startdate));
  const [moveEnd, setMoveEnd] = useState<Date>(new Date(item.enddate));
  const [showDatePicker, setShowDatePicker] = useState<
    null | "date" | "start" | "end"
  >(null);
  const [isSaving, setIsSaving] = useState(false);
  const { openPopup, closePopup } = usePopup();
  const [showRoomPopup, setShowRoomPopup] = useState(false);
  const [rooms, setRooms] = useState<RoomDTO[]>([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(false);

  const handleOpenSheet = () => {
    openModal(
      <View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 4,
          }}
        >
          <IconButton
            icon={ClosedIcon}
            onPress={closeModal}
            iconSize={32}
            iconColor={colors.OnSurface}
          />
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text
              style={{
                fontSize: 11,
                lineHeight: 14,
                color: colors.OnSurfaceVariant,
              }}
            >
              {new Date(item.startdate).toLocaleDateString("de-DE", {
                weekday: "short",
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </Text>
            <Text
              style={{
                fontSize: 11,
                lineHeight: 14,
                color: colors.OnSurfaceVariant,
              }}
            >
              {new Date(item.startdate).toLocaleTimeString("de-DE", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              -{" "}
              {new Date(item.enddate).toLocaleTimeString("de-DE", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </View>
          <View style={{ width: 32 }} />
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: colors.OutlineVariant,
            borderRadius: 2,
          }}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            width: "100%",
            backgroundColor: colors.PrimaryContainer,
            marginTop: 8,
            marginBottom: 16,
            padding: 10,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.OnPrimaryContainer,
            gap: 10,
          }}
        >
          <NextIcon height={64} width={64} color={colors.OnPrimaryContainer} />
          <View>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "medium",
                lineHeight: 20,
                color: colors.OnPrimaryContainer,
              }}
            >
              FIAN232
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "medium",
                lineHeight: 28,
                color: colors.OnPrimaryContainer,
              }}
            >
              {item.name}
            </Text>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
            >
              <TeacherIcon
                height={16}
                width={16}
                color={colors.OnPrimaryContainer}
              />
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "regular",
                  lineHeight: 16,
                  color: colors.OnPrimaryContainer,
                }}
              >
                {item.teacher
                  ? item.teacher
                  : item.substituteTeacher
                  ? item.substituteTeacher
                  : "Kein Lehrer"}
              </Text>
            </View>
          </View>
        </View>
        {getUserRole() === "TEACHER" && (
          <View
            style={{
              flexDirection: "row",
              gap: 8,
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <AssistChip
              title="Stunde verschieben"
              onClick={() => {
                closeModal();
                openPopup(<MoveLessonPopup item={item} onSuccess={() => {}} />);
              }}
              type="filled"
            />
            <AssistChip
              title="Ausfall melden"
              onClick={async () => {
                try {
                  await scheduleAPI.cancelLesson(item.id);
                  closeModal();
                  showNotification("Stunde erfolgreich abgesagt", {
                    type: "success",
                  });
                  await refreshSchedule();
                } catch (error) {
                  showNotification("Fehler beim Absagen der Stunde", {
                    type: "error",
                  });
                  console.error(
                    "Fehler beim Absagen der Unterrichtsstunde:",
                    error
                  );
                }
              }}
              backgroundColors={colors.Error}
              textColor={colors.OnError}
              type="filled"
            />
          </View>
        )}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginBottom: 16,
          }}
        >
          <DoorIcon height={32} width={32} color={colors.OnSurface} />
          <Text
            style={{
              fontSize: 16,
              lineHeight: 24,
              fontWeight: "regular",
              color: colors.OnSurface,
            }}
          >
            {item.room}
          </Text>
          {getUserRole() === "TEACHER" && (
            <IconButton
              icon={EditIcon}
              onPress={() => {
                closeModal();
                openPopup(
                  <RoomSelectPopup
                    onClose={closePopup}
                    activeRoomId={Number(item.roomId)}
                    lessonId={item.id}
                    onSuccess={onRefresh}
                  />
                );
              }}
              padding={4}
              iconSize={24}
              iconColor={colors.Primary}
            />
          )}
        </View>
      </View>
    );
  };

  const onLayout = (event: {
    nativeEvent: { layout: { x: any; y: any; height: any; width: any } };
  }) => {
    const { x, y, height, width } = event.nativeEvent.layout;
    setWidth(width);
    setHeight(height);
  };

  if (!item?.startdate || !item?.enddate) {
    return null;
  }

  const startDate = new Date(item.startdate);
  const endDate = new Date(item.enddate);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    return null;
  }

  const MoveLessonPopup = ({
    item,
    onSuccess,
  }: {
    item: ScheduleItemDTO;
    onSuccess: () => void;
  }) => {
    const { colors } = useContext(ThemeContext);
    const { closePopup } = usePopup();
    const { showNotification } = useNotification();
    const { closeModal } = useModal();
    const { refreshSchedule } = useDateContext();
    const [moveDate, setMoveDate] = useState<Date>(new Date(item.startdate));
    const [moveStart, setMoveStart] = useState<Date>(new Date(item.startdate));
    const [moveEnd, setMoveEnd] = useState<Date>(new Date(item.enddate));
    const [isSaving, setIsSaving] = useState(false);

    return (
      <View
        style={{
          backgroundColor: colors.Surface,
          borderRadius: 16,
          padding: 24,
          width: 320,
          maxWidth: "90%",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 16,
            color: colors.OnSurface,
          }}
        >
          Stunde verschieben
        </Text>
        <View style={{ gap: 4, marginBottom: 16 }}>
          <DateInput
            title="Datum"
            value={moveDate.toISOString()}
            onChangeText={(text) => setMoveDate(new Date(text))}
            type="date"
          />
          <DateInput
            title="Startzeit"
            value={moveStart.toISOString()}
            onChangeText={(text) => setMoveStart(new Date(text))}
            type="time"
          />
          <DateInput
            title="Endzeit"
            value={moveEnd.toISOString()}
            onChangeText={(text) => setMoveEnd(new Date(text))}
            type="time"
          />
        </View>
        <View
          style={{ flexDirection: "row", justifyContent: "flex-end", gap: 12 }}
        >
          <AssistChip title="Abbrechen" onClick={closePopup} type="outlined" />
          <AssistChip
            backgroundColors={colors.Primary}
            textColor={colors.OnPrimary}
            title={isSaving ? "Speichern..." : "Speichern"}
            onClick={async () => {
              setIsSaving(true);
              try {
                const newStart = new Date(moveDate);
                newStart.setHours(
                  moveStart.getHours(),
                  moveStart.getMinutes(),
                  0,
                  0
                );
                const newEnd = new Date(moveDate);
                newEnd.setHours(moveEnd.getHours(), moveEnd.getMinutes(), 0, 0);
                await lessonAPI.updateLesson(item.id, {
                  startTime: newStart.toISOString(),
                  endTime: newEnd.toISOString(),
                });
                closeModal();
                closePopup();
                showNotification("Stunde erfolgreich verschoben", {
                  type: "success",
                });
                await refreshSchedule();
                onSuccess();
              } catch (error) {
                showNotification("Fehler beim Verschieben der Stunde", {
                  type: "error",
                });
              } finally {
                setIsSaving(false);
              }
            }}
            type="filled"
          />
        </View>
      </View>
    );
  };

  const RoomSelectPopup = ({
    onClose,
    activeRoomId,
    lessonId,
    onSuccess,
  }: {
    onClose: () => void;
    activeRoomId?: number;
    lessonId: number;
    onSuccess?: () => void;
  }) => {
    const { colors } = useContext(ThemeContext);
    const { showNotification } = useNotification();
    const { refreshSchedule } = useDateContext();
    const [rooms, setRooms] = useState<RoomDTO[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    React.useEffect(() => {
      roomAPI
        .getAllRooms()
        .then((data) => {
          setRooms(data);
          setIsLoading(false);
        })
        .catch(() => {
          setError("Fehler beim Laden der Räume.");
          setIsLoading(false);
        });
    }, []);

    const handleSelectRoom = async (roomId: number) => {
      setIsSaving(true);
      try {
        await lessonAPI.updateLesson(lessonId, { roomId });
        showNotification("Raum erfolgreich geändert", { type: "success" });
        await refreshSchedule();
        onClose();
        if (onSuccess) onSuccess();
      } catch (e) {
        showNotification("Fehler beim Ändern des Raums", { type: "error" });
      } finally {
        setIsSaving(false);
      }
    };

    return (
      <View
        style={{
          backgroundColor: colors.Surface,
          borderRadius: 16,
          padding: 24,
          width: 320,
          maxWidth: "90%",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 16,
            color: colors.OnSurface,
          }}
        >
          Raum ändern
        </Text>
        {isLoading ? (
          <Text style={{ color: colors.OnSurfaceVariant }}>Lade Räume...</Text>
        ) : error ? (
          <Text style={{ color: colors.Error }}>{error}</Text>
        ) : rooms.length === 0 ? (
          <Text style={{ color: colors.OnSurfaceVariant }}>
            Keine Räume gefunden.
          </Text>
        ) : (
          <FlatList
            data={rooms}
            keyExtractor={(room) => room.id.toString()}
            style={{ maxHeight: 300 }}
            renderItem={({ item: room }) => (
              <Pressable
                onPress={() => handleSelectRoom(room.id)}
                disabled={isSaving}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 8,
                  borderWidth: 1,
                  backgroundColor:
                    room.id === activeRoomId
                      ? colors.SurfaceContainer
                      : "transparent",
                  borderColor:
                    room.id === activeRoomId ? colors.Primary : colors.Outline,
                  borderRadius: 6,
                  marginBottom: 6,
                  opacity: isSaving ? 0.6 : 1,
                }}
              >
                <Text
                  style={{
                    color:
                      room.id === activeRoomId
                        ? colors.Primary
                        : colors.OnSurface,
                    fontWeight: room.id === activeRoomId ? "bold" : "normal",
                  }}
                >
                  {room.location}
                </Text>
              </Pressable>
            )}
          />
        )}
        <View style={{ marginTop: 16, alignItems: "flex-end" }}>
          <AssistChip title="Schließen" onClick={onClose} type="outlined" />
        </View>
      </View>
    );
  };

  return (
    <View
      onLayout={onLayout}
      style={{
        padding: 4,
        height: calculateTimeDifference(startDate, endDate) * 1.4,
        flex: 1,
      }}
    >
      <Pressable
        onPress={handleOpenSheet}
        style={({ pressed }) => [
          {
            height: "100%",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: width > 70 ? 12 : 4,
            paddingVertical: height > 40 ? 8 : 4,
            borderRadius: 6,
            backgroundColor: item.cancelled
              ? colors.SurfaceContainerHighest
              : colors.PrimaryContainer,
            shadowOpacity: 0.2,
            shadowRadius: 2,
            shadowOffset: { width: 0, height: 1 },
            shadowColor: colors.Shadow,
            elevation: 2,
            borderWidth: item.cancelled ? 2 : 0,
            borderColor: colors.Error,
            overflow: "hidden",
            position: "relative",
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        {item.cancelled && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              justifyContent: "center",
              alignItems: "center",
              opacity: 0.5,
            }}
          >
            <CancelXIcon size={Math.max(width, height)} color={colors.Error} />
          </View>
        )}
        <View
          style={{
            width: "100%",
            flexDirection: width > 150 ? "row" : "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: height > 80 ? 10 : 2,
          }}
        >
          <View
            style={{
              overflow: "hidden",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              flex: width > 150 ? 1 : 0,
            }}
          >
            {width > 249 && (
              <NextIcon
                height={32}
                width={32}
                color={colors.OnPrimaryContainer}
              />
            )}
            <Text
              numberOfLines={height > 80 ? 3 : 2}
              ellipsizeMode="tail"
              style={{
                textAlign: width > 150 ? "left" : "center",
                flex: 1,
                fontSize: width < 60 ? 12 : height > 80 ? 16 : 12,
                fontWeight: "600",
                color: colors.OnPrimaryContainer,
              }}
            >
              {item.name}
            </Text>
          </View>
          {width > 80 && height > 40 && (
            <View style={{ alignItems: "flex-end", gap: height > 80 ? 4 : 2 }}>
              <View
                style={{
                  flexDirection: "row",
                  gap: height > 80 ? 4 : 2,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: height > 80 ? 12 : 10,
                    color: colors.OnPrimaryContainer,
                  }}
                >
                  {item.substituteTeacher
                    ? item.substituteTeacher
                    : item.teacher}
                </Text>
                <TeacherIcon
                  height={height > 80 ? 14 : 10}
                  width={height > 80 ? 14 : 10}
                  color={colors.OnPrimaryContainer}
                />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: height > 80 ? 4 : 2,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: height > 80 ? 12 : 10,
                    color: colors.OnPrimaryContainer,
                  }}
                >
                  {item.room}
                </Text>
                <DoorIcon
                  height={height > 80 ? 14 : 10}
                  width={height > 80 ? 14 : 10}
                  color={colors.OnPrimaryContainer}
                />
              </View>
            </View>
          )}
        </View>
      </Pressable>
    </View>
  );
};

export default ScheduleDayItem;

const styles = StyleSheet.create({});
