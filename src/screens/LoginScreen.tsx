import { Image } from "expo-image";
import { Button, View } from "react-native";
import React, { useContext, useState } from "react";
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

export default function LoginScreen() {
  const [userInput, setUserInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [saveLoginData, setSaveLoginData] = useState(false);
  const api = authAPI;

  const { login } = useAuth();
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
              placeholder="max.mustermann@mail.de | max.mustermann..."
              type="text"
              title="Benutzername / E-Mail Adresse"
            />
            <TextInput
              icon={LockIcon}
              value={passwordInput}
              onChangeText={(text) => setPasswordInput(text)}
              placeholder="your password..."
              type="password"
              title="Password"
            />
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Checkbox
                label="Login Daten speichern?"
                checked={saveLoginData}
                onChange={() => {
                  setSaveLoginData(!saveLoginData);
                }}
              />
              <TFLink
                onPress={() => {
                  router.push("/forgot_password");
                }}
                label="Password vergessen?"
              />
            </View>
          </View>
        </View>
        <TFButton
          onPress={async () => {
            console.log("HALLO");
            const response = await login(
              userInput,
              passwordInput,
              saveLoginData
            );

            if (response.status === 200) {
              router.replace("/homework");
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
