import {
  View,
  Text,
  TextInput,
  StyleSheet,
  DimensionValue,
} from "react-native";
import React, { useContext, useState, useEffect } from "react";
import ThemeContext from "../../context/ThemeContext";
import { addOpacityfromColors } from "../../utils/opacity";
import { SvgProps } from "react-native-svg";
import EyeIcon from "../../assets/svgs/EyeIcon";
import IconButton from "../buttons/iconButtons/IconButton";
import ClosedEye from "../../assets/svgs/ClosedEye";
import ClosedIcon from "../../assets/svgs/ClosedIcon";

interface ITFTextInput {
  icon?: React.FC<SvgProps>;
  type: "text" | "password" | "numeric" | "telefon";
  onChangeText?: (text: string) => void;
  onFocusChange?: (isFocused: boolean) => void;
  width?: DimensionValue;
  margin?: number;
  placeholder?: string;
  title?: string;
  subTitle?: string;
  disable?: boolean;
  error?: boolean;
  onEnterKeyHitting?: () => void;
  value?: string;
}

export default function TFTextInput({
  icon: Icon,
  type,
  onChangeText = (text: string) => {},
  onFocusChange = (isFocused: boolean) => {},
  width,
  margin,
  placeholder,
  title,
  subTitle,
  disable,
  error,
  onEnterKeyHitting,
  value,
}: ITFTextInput) {
  const { colors } = useContext(ThemeContext);

  const [isVisible, setIsVisible] = useState(false);
  const [isHide, setIsHide] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleFocusChange = (focused: boolean) => {
    setIsFocused(focused);
    onFocusChange(focused);
  };

  const handleTextChange = (text: string) => {
    if (type === "numeric") {
      // Entferne alle nicht-numerischen Zeichen
      const cleaned = text.replace(/\D/g, "");
      onChangeText(cleaned);
    } else if (type === "telefon") {
      // Erlaube nur Zahlen, +, -, Leerzeichen und Klammern
      const cleaned = text.replace(/[^\d\s\+\-\(\)]/g, "");
      onChangeText(cleaned);
    } else {
      onChangeText(text);
    }
    text.length > 0 ? setIsVisible(true) : setIsVisible(false);
  };

  const getKeyboardType = () => {
    switch (type) {
      case "numeric":
        return "numeric";
      case "telefon":
        return "phone-pad";
      default:
        return "default";
    }
  };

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
      <View
        style={{
          ...styles.textInputContainer,
          paddingLeft: Icon ? 8 : 14,
          paddingRight: isVisible || type === "password" ? 8 : 14,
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
        {Icon && (
          <Icon
            width={20}
            height={20}
            color={
              disable
                ? colors.OutlineVariant
                : error
                ? colors.Error
                : colors.OnSurface
            }
          />
        )}
        <TextInput
          keyboardType={getKeyboardType()}
          secureTextEntry={type === "password" && !isHide}
          value={value}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          onFocus={() => handleFocusChange(true)}
          onBlur={() => handleFocusChange(false)}
          editable={!disable}
          selectTextOnFocus={!disable}
          onChangeText={(text) => {
            handleTextChange(text);
          }}
          placeholder={placeholder}
          placeholderTextColor={
            disable
              ? colors.OutlineVariant
              : error
              ? addOpacityfromColors(colors.Error, 0.8)
              : colors.OnSurfaceVariant
          }
          onSubmitEditing={onEnterKeyHitting}
          style={{
            flex: 1,
            color: disable
              ? colors.OutlineVariant
              : error
              ? colors.Error
              : colors.OnSurface,
          }}
        />
        {type === "password" ? (
          isHide ? (
            <IconButton
              disabled={disable}
              padding={4}
              icon={EyeIcon}
              iconSize={20}
              iconColor={disable ? colors.OutlineVariant : colors.OnSurface}
              onPress={() => {
                setIsHide(!isHide);
              }}
            />
          ) : (
            <IconButton
              disabled={disable}
              padding={4}
              icon={ClosedEye}
              iconSize={20}
              iconColor={disable ? colors.OutlineVariant : colors.OnSurface}
              onPress={() => {
                setIsHide(!isHide);
              }}
            />
          )
        ) : (
          isVisible &&
          !disable && (
            <IconButton
              disabled={disable}
              padding={4}
              icon={ClosedIcon}
              iconColor={error ? colors.Error : colors.OnSurface}
              iconSize={20}
              onPress={() => {
                handleTextChange("");
              }}
            />
          )
        )}
      </View>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 2,
  },
  textInputContainer: {
    gap: 6,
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
