import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useContext } from "react";
import { Colors } from "../../styles/light";
import { SvgProps } from "react-native-svg";
import ThemeContext from "../../context/ThemeContext";
import { addOpacityfromColors } from "../../utils/opacity";

interface IAssistChip {
  title: string;
  backgroundColors?: Colors;
  icon?: React.FC<SvgProps>;
  textColor?: Colors;
  onClick: () => void;
}

export default function AssistChip({
  title,
  backgroundColors,
  icon,
  textColor,
  onClick,
}: IAssistChip) {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = React.useState(false);

  return (
    <View
      style={{ justifyContent: "center", alignItems: "center", padding: 4 }}
    >
      <TouchableOpacity
        onPress={onClick}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        activeOpacity={1}
        style={{
          shadowColor: colors.Shadow,
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          backgroundColor: backgroundColors
            ? (backgroundColors as unknown as string)
            : (colors.SurfaceContainer as unknown as string),
          borderRadius: 6,
        }}
      >
        <View
          style={{
            backgroundColor: isPressed
              ? addOpacityfromColors(colors.OnSurface, 0.12)
              : "transparent",
            paddingHorizontal: 24,
            paddingVertical: 8,
            borderRadius: 6,
          }}
        >
          <Text
            style={{
              color: textColor
                ? (textColor as unknown as string)
                : colors.Primary,
              fontWeight: "bold",
            }}
          >
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});

// TODO - Add Icons
