import React, { useContext } from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import ThemeContext from "../../../context/ThemeContext";
import { addOpacityfromColors } from "../../../utils/opacity";
import { Colors } from "../../../styles/light";
import { SvgProps } from "react-native-svg";

interface IconButtonProps {
  padding?: number;
  iconSize?: number;
  iconColor?: string;
  icon?: React.FC<SvgProps>;
  onPress?: () => void;
  onPressIn?: () => void; // Neue Prop für onPressIn
  onPressOut?: () => void; // Neue Prop für onPressOut
  onLongPress?: () => void;
  disabled?: boolean;
  rotate?: number;
}

export default function IconButton({
  rotate = 0,
  icon: Icon,
  iconSize = 24,
  iconColor,
  onPress,
  onLongPress, // Hinzugefügt
  onPressOut,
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
      onLongPress={onLongPress} // Hinzugefügt
      delayLongPress={200} // Verzögerung für Langdruck
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => {
        setIsPressed(false);
        if (onPressOut) onPressOut();
      }}
    >
      {Icon && (
        <Icon
          style={{ transform: [{ rotate: `${rotate}deg` }] }}
          height={iconSize}
          width={iconSize}
          color={iconColor}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
  },
});
