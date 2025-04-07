import React, { useEffect } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider } from "./src/context/ThemeContext";
import axios from "axios";
import ExpoImage from "expo-image/build/ExpoImage";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  useEffect(() => {
    AsyncStorage.getItem("baseURL").then((url) => {
      axios.defaults.baseURL = url || "";
    });
  }, []);

  return (
    <ThemeProvider>
      <SafeAreaView>
        <View>
          <StatusBar style="auto" />
        </View>
      </SafeAreaView>
    </ThemeProvider>
  );
}
