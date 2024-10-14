import React, { useContext } from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import ThemeContext from "../../../context/ThemeContext";
import { addOpacityfromColors } from "../../../utils/opacity";

interface IconButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
}

export default function IconButton({ children, onPress }: IconButtonProps) {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = React.useState(false);

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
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
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderRadius: 6,
  },
});
