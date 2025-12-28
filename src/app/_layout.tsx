import { StatusBar, Platform } from "react-native";
import React, { useContext, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useNavigation } from "expo-router";
import ThemeContext, { ThemeProvider } from "../context/ThemeContext";
import { NotificationProvider } from "../context/NotificationContext";
import * as NavigationBar from "expo-navigation-bar";
import { AuthProvider } from "../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { ModalProvider } from "../context/ModalContext";
import { PopupProvider } from "../context/PopupContext";

export default function Layout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ModalProvider>
          <NotificationProvider>
            <PopupProvider>
              <Rootlayout />
            </PopupProvider>
          </NotificationProvider>
        </ModalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function Rootlayout() {
  const navigation = useNavigation();
  const { colors, theme } = useContext(ThemeContext);
  Platform.OS === "android" &&
    NavigationBar.setBackgroundColorAsync(colors.Background);

  return (
    <SafeAreaView
      style={{
        paddingBottom: -100,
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
        <Stack
          initialRouteName="login"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.Background },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="edit/user" />
          <Stack.Screen name="add/user" />
          <Stack.Screen name="login" />
          <Stack.Screen name="forgot_password/index" />
          <Stack.Screen name="forgot_password/confirm" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </NotificationProvider>
    </SafeAreaView>
  );
}
