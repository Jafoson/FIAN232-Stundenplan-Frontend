import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useContext } from "react";
import { Colors } from "../../styles/light";
import { SvgProps } from "react-native-svg";
import ThemeContext from "../../context/ThemeContext";
import { addOpacityfromColors } from "../../utils/opacity";
import ClosedIcon from "../../assets/svgs/ClosedIcon";

interface IAssistChip {
  type: "filled" | "outlined";
  title: string;
  backgroundColors?: string;
  icon?: React.FC<SvgProps>;
  textColor?: string;
  onClick: () => void;
  hasCloseButton?: boolean;
}

export default function AssistChip({
  title,
  type = "filled",
  backgroundColors,
  icon,
  textColor,
  onClick,
  hasCloseButton = false,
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
          borderWidth: type === "outlined" ? 1 : 0,
          borderColor: type === "outlined" ? colors.Outline : "transparent",
          shadowColor: type === "filled" ? colors.Shadow : "transparent",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          backgroundColor:
            type === "filled"
              ? backgroundColors
                ? backgroundColors
                : colors.SurfaceContainer
              : "transparent",
          borderRadius: 6,
        }}
      >
        <View
          style={{
            gap: 4,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: isPressed
              ? addOpacityfromColors(colors.OnSurface, 0.12)
              : "transparent",
            paddingVertical: hasCloseButton ? 4 : 8,
            paddingRight: hasCloseButton ? 18 : 24,
            paddingLeft: 24,
            borderRadius: 6,
          }}
        >
          <Text
            style={{
              color:
                type === "filled"
                  ? textColor
                    ? textColor
                    : colors.Primary
                  : colors.OnSurface,
              fontWeight: "bold",
            }}
          >
            {title}
          </Text>
          {hasCloseButton && (
            <ClosedIcon width={20} height={20} color={colors.OnSurface} />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});

// TODO - Add Icons
