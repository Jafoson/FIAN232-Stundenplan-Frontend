import React, { useContext } from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import ThemeContext from "../../../context/ThemeContext";
import { addOpacityfromColors } from "../../../utils/opacity";
import { Colors } from "../../../styles/light";
import { SvgProps } from "react-native-svg";

// TODO 1: Create disable functionality for the button

interface IconButtonProps {
  padding?: number;
  iconSize?: number;
  iconColor?: string;
  icon?: React.FC<SvgProps>;
  onPress?: () => void;
  disabled?: boolean;
}

export default function IconButton({
  icon: Icon,
  iconSize = 24,
  iconColor,
  onPress,
  padding = 0,
  disabled,
}: IconButtonProps) {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = React.useState(false);

  iconColor = iconColor ? iconColor : colors.OnSurface;
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.container,
        {
          padding: padding,
          backgroundColor: isPressed
            ? addOpacityfromColors(colors.OnSurface, 0.12)
            : "transparent",
        },
      ]}
      activeOpacity={1}
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
    >
      {Icon && <Icon height={iconSize} width={iconSize} color={iconColor} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
  },
});
