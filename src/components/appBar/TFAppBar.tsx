import { View, Text, StyleSheet } from "react-native";
import React, { useContext } from "react";
import IconButton from "../buttons/iconButtons/IconButton";
import BackIcon from "../../assets/svgs/BackIcon";
import ThemeContext from "../../context/ThemeContext";
import { useRouter } from "expo-router";

interface ITFAppBarProps {
  leading?: React.ReactNode;
  actions?: React.ReactNode[];
  title?: string;
  isTitleCenter?: boolean;
  backgroundColor?: string;
  isBackButton?: boolean;
}

export default function TFAppBar({
  leading,
  actions,
  title,
  isTitleCenter,
  backgroundColor,
  isBackButton,
}: ITFAppBarProps) {
  const { colors } = useContext(ThemeContext);
  const router = useRouter();
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: backgroundColor && backgroundColor,
        paddingBottom: 8,
      }}
    >
      {isBackButton ? (
        <IconButton
          icon={BackIcon}
          iconSize={32}
          onPress={() => router.back()}
        />
      ) : (
        leading
      )}
      <Text
        style={{
          ...styles.title,
          color: colors.OnSurface,
          textAlign: isTitleCenter ? "center" : "left",
        }}
      >
        {title}
      </Text>
      <View style={styles.actionContainer}>
        {actions?.map((item, index) => {
          return <React.Fragment key={index}>{item}</React.Fragment>;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 8,
  },

  title: {
    letterSpacing: -0.15,
    flex: 1,
    fontSize: 24,
    fontWeight: "500",
    lineHeight: 32,
  },

  actionContainer: {
    flexDirection: "row",
    gap: 0,
  },
});
