import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ThemeContext from "../../context/ThemeContext";
import CheckIcon from "../../assets/svgs/CheckIcon";
import { addOpacityfromColors } from "../../utils/opacity";

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
  const { colors } = useContext(ThemeContext);
  const [isPressed, setIsPressed] = React.useState(false);
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={[styles.container]}
      onPress={() => onChange(!checked)}
    >
      <View
        style={[
          styles.checkbox,
          { borderColor: colors.Outline },
          checked && {
            backgroundColor: colors.Primary,
            borderColor: colors.Primary,
          },
        ]}
      >
        <View
          style={{
            borderRadius: 4,
            backgroundColor: checked
              ? isPressed
                ? addOpacityfromColors(colors.OnPrimary, 0.12)
                : "transparent"
              : isPressed
              ? addOpacityfromColors(colors.OnSurface, 0.12)
              : "transparent",
          }}
        >
          <CheckIcon
            color={checked ? colors.Background : "transparent"}
            height={16}
            width={16}
          />
        </View>
      </View>
      <Text style={[styles.label, { color: colors.OnSurface }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  checkbox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 18,
    height: 18,
    borderWidth: 2,
    borderRadius: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "400",
  },
});

export default Checkbox;
