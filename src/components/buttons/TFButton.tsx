import React, { useContext, useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  DimensionValue,
  View,
} from "react-native";
import ThemeContext from "../../context/ThemeContext";
import { addOpacityfromColors } from "../../utils/opacity";
import { SvgProps } from "react-native-svg";

// TODO 1: Create disable functionality for the button

interface IButtonProps {
  type?: "filled" | "tonal" | "outlined" | "text";
  width?: DimensionValue;
  title: string;
  onPress: () => void;
  isFullWidth?: boolean;
  textColor?: string;
  icon?: React.FC<SvgProps>;
  isIconRight?: boolean;
  disable?: boolean;
}

export default function TFButton({
  type = "filled",
  width,
  title,
  onPress,
  isFullWidth,
  textColor,
  icon: Icon,
  isIconRight,
  disable,
}: IButtonProps) {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = useState(false);

  const getBackground = () => {
    switch (type) {
      case "filled":
        return colors.Primary;
      case "outlined":
        return "transparent";
      case "tonal":
        return colors.SecondaryContainer;
      case "text":
        return "transparent";

      default:
        return colors.Primary;
    }
  };

  const onOpacity = () => {
    switch (type) {
      case "filled":
        return isPressed
          ? addOpacityfromColors(colors.OnPrimary, 0.12)
          : "transparent";
      case "outlined":
        return isPressed
          ? addOpacityfromColors(colors.OnSurface, 0.12)
          : "transparent";
      case "text":
        return isPressed
          ? addOpacityfromColors(colors.OnSurface, 0.12)
          : "transparent";
      case "tonal":
        return isPressed
          ? addOpacityfromColors(colors.OnSecondaryContainer, 0.12)
          : "transparent";

      default:
        return isPressed
          ? addOpacityfromColors(colors.OnPrimary, 0.12)
          : "transparent";
    }
  };

  const buttonWrapperStyle = {
    backgroundColor: getBackground(),

    borderWidth: type === "outlined" ? 2 : 0,
    borderColor: type === "outlined" ? colors.Outline : "transparent",
  };

  const buttonStyle = {
    backgroundColor: onOpacity(),
    width: isFullWidth ? "100%" : width ? width : "auto",
    paddingLeft: Icon && !isIconRight ? 16 : 24,
    paddingRight: Icon && isIconRight ? 16 : 24,
    flexDirection: isIconRight ? "row-reverse" : "row",
  };

  const textStyle = {
    color: textColor
      ? textColor
      : type == "filled"
      ? colors.OnPrimary
      : type == "tonal"
      ? colors.OnSecondaryContainer
      : type == "outlined"
      ? colors.OnBackground
      : colors.Primary,
  };

  return (
    <View
      style={{
        ...styles.buttonWrapper,
        ...buttonWrapperStyle,
      }}
    >
      <TouchableOpacity
        onPress={() => {
          onPress();
        }}
        activeOpacity={0.8}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        style={{
          ...styles.button,
          ...buttonStyle,
        }}
        disabled={disable}
      >
        {Icon && (
          <Icon
            height={24}
            width={24}
            color={
              textColor
                ? textColor
                : type === "filled"
                ? colors.OnPrimary
                : type === "outlined" || type === "text"
                ? colors.OnSurface
                : type === "tonal"
                ? colors.OnSecondaryContainer
                : colors.OnPrimary
            }
          />
        )}
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonWrapper: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    flexDirection: "row",
    backgroundColor: "red",
  },
  button: {
    gap: 6,
    height: "100%",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 20,
  },
});
