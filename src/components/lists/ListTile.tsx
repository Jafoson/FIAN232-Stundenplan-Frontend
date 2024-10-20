import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React, { useContext, useState } from "react";
import ThemeContext from "../../context/ThemeContext";
import NextIcon from "../../assets/svgs/NextIcon";
import { SvgProps } from "react-native-svg";
import { getInitials } from "../../utils/initials";
import { addOpacityfromColors } from "../../utils/opacity";

// TODO erweiter und verfeiner List Tile damit es überall benutz werden kann

interface IListTileProps {
  imgURL?: string;
  onPress: () => void;
  title: string;
  showImage?: boolean;
  showTrailingIcon?: boolean;
  trailingIcon?: React.ReactNode;
}

export default function ListTile({
  imgURL,
  onPress,
  title,
  showImage,
  showTrailingIcon,
  trailingIcon,
}: IListTileProps) {
  const [isPressed, setIsPressed] = useState(false);
  const { colors } = useContext(ThemeContext);
  return (
    <TouchableOpacity
      style={{
        ...styles.listTileContainer,
        backgroundColor: isPressed
          ? addOpacityfromColors(colors.OnSurface, 0.12)
          : "transparent",
      }}
      activeOpacity={1}
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
    >
      {imgURL ? (
        <Image
          source={{ uri: imgURL }}
          style={{ width: 52, height: 52 }}
          resizeMode="contain"
        />
      ) : (
        <View
          style={{
            ...styles.initialsContainer,
            backgroundColor: colors.TertiaryContainer,
          }}
        >
          <Text
            style={{
              ...styles.initialsTitle,
              color: colors.OnTertiaryContainer,
            }}
          >
            {getInitials(title, 2)}
          </Text>
        </View>
      )}
      <Text
        style={{
          ...styles.listTileTitle,
          color: colors.OnBackground,
        }}
      >
        {title}
      </Text>
      <NextIcon
        height={24}
        width={24}
        color={colors.OnSurface}
        style={styles.listTileImage}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  listTileContainer: {
    borderRadius: 14,
    gap: 10,
    height: 68,
    flexDirection: "row",
    width: "100%", // Fügen Sie dies hinzu
    justifyContent: "space-between", // Fügen Sie dies hinzu
    alignItems: "center", // Fügen Sie dies hinzu, um vertikale Zentrierung zu erreichen
    padding: 10,
  },
  listTileTitle: {
    flex: 1,
    width: "100%",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 24,
    letterSpacing: 0.15,
  },
  listTileImage: {
    borderRadius: 8,
  },
  initialsContainer: {
    height: 52,
    width: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  initialsTitle: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
});
