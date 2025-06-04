import {
  View,
  Text,
  StyleSheet,
  DimensionValue,
  Platform,
  Pressable,
} from "react-native";
import React, { useContext, useState } from "react";
import ThemeContext from "../../context/ThemeContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import IconButton from "../buttons/iconButtons/IconButton";
import CalendarIcon from "../../assets/svgs/CalendarIcon";
import ClockIcon from "../../assets/svgs/ClockIcon";

interface IDateInput {
  onChangeText?: (text: string) => void;
  onFocusChange?: (isFocused: boolean) => void;
  width?: DimensionValue;
  margin?: number;
  placeholder?: string;
  title?: string;
  subTitle?: string;
  disable?: boolean;
  error?: boolean;
  value?: string;
  type?: "date" | "time";
  dateType?: "date" | "birthday";
}

export default function DateInput({
  onChangeText = (text: string) => {},
  onFocusChange = (isFocused: boolean) => {},
  width,
  margin,
  placeholder,
  title,
  subTitle,
  disable,
  error,
  value,
  type = "date",
  dateType = "date",
}: IDateInput) {
  const today = new Date();
  const { colors } = useContext(ThemeContext);
  const [isFocused, setIsFocused] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const handleFocusChange = (focused: boolean) => {
    setIsFocused(focused);
    onFocusChange(focused);
    if (focused && !disable) {
      setShowPicker(true);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      onChangeText(selectedDate.toISOString());
    }
  };

  const displayValue = value
    ? type === "date"
      ? new Date(value).toLocaleDateString("de-DE")
      : new Date(value).toLocaleTimeString("de-DE", {
          hour: "2-digit",
          minute: "2-digit",
        })
    : "";

  // Für Geburtstag: min = heute - 120 Jahre, max = heute
  let minimumDate = new Date(
    today.getFullYear() - 120,
    today.getMonth(),
    today.getDate()
  );
  let maximumDate =
    dateType === "date"
      ? new Date(today.getFullYear() + 120, today.getMonth(), today.getDate())
      : today;

  return (
    <View
      style={{
        ...styles.container,
        width: width ? width : "100%",
        margin: margin ? margin : 0,
      }}
    >
      <Text
        style={{
          ...styles.title,
          color: disable
            ? colors.OutlineVariant
            : error
            ? colors.Error
            : colors.OnSurface,
        }}
      >
        {title}
      </Text>
      <Pressable
        onPress={() => !disable && setShowPicker(!showPicker)}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        onFocus={() => handleFocusChange(true)}
        onBlur={() => handleFocusChange(false)}
      >
        <View
          style={{
            ...styles.inputContainer,
            borderColor: disable
              ? colors.OutlineVariant
              : error
              ? colors.Error
              : colors.Outline,
            borderWidth:
              (isFocused && !disable) || (isPressed && !disable) ? 2 : 1,
            backgroundColor:
              isPressed && !disable
                ? colors.SurfaceContainer
                : isFocused && !disable
                ? colors.SurfaceContainerLowest
                : "transparent",
          }}
        >
          <Text
            style={{
              flex: 1,
              color: disable
                ? colors.OutlineVariant
                : error
                ? colors.Error
                : displayValue
                ? colors.OnSurface
                : colors.OnSurfaceVariant,
            }}
          >
            {displayValue || placeholder}
          </Text>
          <IconButton
            icon={type === "date" ? CalendarIcon : ClockIcon}
            onPress={() => setShowPicker(!showPicker)}
            iconColor={colors.OnSurface}
            iconSize={20}
          />
        </View>
      </Pressable>
      {subTitle && (
        <Text
          style={{
            ...styles.subTitle,
            color: disable
              ? colors.OutlineVariant
              : error
              ? colors.Error
              : colors.OnSurfaceVariant,
          }}
        >
          {subTitle}
        </Text>
      )}
      {showPicker && (
        <View style={{ marginTop: 4 }}>
          <DateTimePicker
            value={value ? new Date(value) : new Date()}
            mode={type}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 2,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    fontSize: 14,
    borderRadius: 8,
    height: 40,
    borderWidth: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "400",
  },
  subTitle: {
    marginTop: 2,
    paddingLeft: 6,
    fontSize: 12,
  },
});
