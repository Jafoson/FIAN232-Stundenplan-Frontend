import { Image } from "expo-image";
import { Button, View } from "react-native";
import React, { useContext, useState, useEffect } from "react";
import TFAppBar from "../components/appBar/TFAppBar";
import TextInput from "../components/inputs/TextInput";
import SearchIcon from "../assets/svgs/SearchIcon";
import MailIcon from "../assets/svgs/MailIcon";
import LockIcon from "../assets/svgs/LockIcon";
import TFButton from "../components/buttons/TFButton";
import Checkbox from "../components/inputs/Checkbox";
import TFLink from "../components/inputs/Link";
import { router } from "expo-router";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../api/authApi";
import { AxiosError, AxiosResponse } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function LoginScreen() {
  const [userInput, setUserInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const saveLoginData = true;
  const api = authAPI;

  const { login } = useAuth();

  useEffect(() => {
    // Setze die baseURL direkt beim Start
    const setBaseUrl = async () => {
      const url =
        "https://4f60-2a02-8108-8b0a-3300-94ed-3f16-199a-6b24.ngrok-free.app"; // <-- HIER deine URL eintragen!
      axios.defaults.baseURL = url;
      await AsyncStorage.setItem("baseURL", url);
      console.log("[LoginScreen] baseURL gesetzt auf:", url);
    };
    setBaseUrl();
  }, []);

  return (
    <View>
      <TFAppBar title="BBS 2 - Wolfsburg" isBackButton />
      <View
        style={{
          gap: 40,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 16,
        }}
      >
        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            gap: 25,
          }}
        >
          <Image
            source={"https://bbs2wob.de/iserv/logo/logo.jpg"}
            contentFit="contain"
            style={{ width: "100%", maxWidth: 300, height: 256 }}
          />
          <View style={{ width: "100%", gap: 8 }}>
            <TextInput
              icon={MailIcon}
              value={userInput}
              onChangeText={(text) => setUserInput(text)}
              placeholder="max.mustermann@mail.de..."
              type="text"
              title="E-Mail Adresse"
            />
            <TextInput
              icon={LockIcon}
              value={passwordInput}
              onChangeText={(text) => setPasswordInput(text)}
              placeholder="your password..."
              type="password"
              title="Password"
            />
            {/* Login-Daten werden immer gespeichert */}
          </View>
        </View>
        <TFButton
          onPress={async () => {
            const response = await login(
              userInput,
              passwordInput,
              saveLoginData
            );

            if (response.status === 200) {
              router.replace("/schedule");
            } else {
              console.log("Login failed");
            }
          }}
          title="Login"
          isFullWidth
          type="filled"
        />
      </View>
    </View>
  );
}
