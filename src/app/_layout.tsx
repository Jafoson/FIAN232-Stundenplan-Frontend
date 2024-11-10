import { StatusBar, Platform } from "react-native";
import React, { useContext, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Slot } from "expo-router";
import ThemeContext, { ThemeProvider } from "../context/ThemeContext";
import { NotificationProvider } from "../context/NotificationContext";

function ThemedLayout() {
  const { colors, theme } = useContext(ThemeContext);

  useEffect(() => {}, [colors, theme]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.Background,
      }}
    >
      <StatusBar
        barStyle={
          Platform.OS === "android"
            ? theme === "dark"
              ? "light-content"
              : "dark-content"
            : "default"
        }
        backgroundColor={colors.SurfaceContainerHighest}
      />
      <NotificationProvider>
        <Slot />
      </NotificationProvider>
    </SafeAreaView>
  );
}

export default function HomeLayout() {
  return (
    <ThemeProvider>
      <ThemedLayout />
    </ThemeProvider>
  );
}
