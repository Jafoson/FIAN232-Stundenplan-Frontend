import { Image } from "expo-image";
import { Button, View } from "react-native";
import React, { useState } from "react";
import TFAppBar from "../components/appBar/TFAppBar";
import TextInput from "../components/inputs/TextInput";
import SearchIcon from "../assets/svgs/SearchIcon";
import MailIcon from "../assets/svgs/MailIcon";
import LockIcon from "../assets/svgs/LockIcon";
import TFButton from "../components/buttons/TFButton";
import Checkbox from "../components/inputs/Checkbox";
import TFLink from "../components/inputs/Link";
import { useRouter } from "expo-router";

export default function ForgotPasswordScreen() {
  const [userInput, setUserInput] = useState("");
  const router = useRouter();

  return (
    <View>
      <TFAppBar isBackButton />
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
          <View style={{ width: "100%", gap: 8 }}>
            <TextInput
              icon={MailIcon}
              value={userInput}
              onChangeText={(text) => setUserInput(text)}
              placeholder="max.mustermann@mail.de..."
              type="text"
              title="E-Mail Adresse"
            />
          </View>
        </View>
        <TFButton onPress={() => {}} title="Login" isFullWidth type="filled" />
      </View>
    </View>
  );
}
