import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React, { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";
import { addOpacityfromColors } from "../../utils/opacity";

interface ITFLinkProps {
  label: string;
  onPress: () => void;
  size?: number;
}

export default function TFLink({ label, onPress, size }: ITFLinkProps) {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = React.useState(false);
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onPress={onPress}
      style={[
        styles.wrapper,
        {
          backgroundColor: isPressed
            ? addOpacityfromColors(colors.OnSurface, 0.12)
            : "transparent",
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: colors.Secondary, fontSize: size ? size : 12 },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontWeight: "500",
    textDecorationLine: "underline",
  },
});
