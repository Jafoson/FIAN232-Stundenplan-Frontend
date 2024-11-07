import { Image } from "expo-image";
import { Button, View, Text } from "react-native";
import React, { useContext, useState } from "react";
import TFAppBar from "../components/appBar/TFAppBar";
import TextInput from "../components/inputs/TextInput";
import SearchIcon from "../assets/svgs/SearchIcon";
import MailIcon from "../assets/svgs/MailIcon";
import LockIcon from "../assets/svgs/LockIcon";
import TFButton from "../components/buttons/TFButton";
import Checkbox from "../components/inputs/Checkbox";
import TFLink from "../components/inputs/Link";
import { useRouter } from "expo-router";
import MailBoxIcon from "../assets/svgs/MailboxIcon";
import ThemeContext from "../context/ThemeContext";
import BackIcon from "../assets/svgs/BackIcon";

export default function ForgotPasswordScreen() {
  const { colors } = useContext(ThemeContext);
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
          <MailBoxIcon height={256} width={256} color={colors.Secondary} />
          <View style={{ width: "100%", alignItems: "center" }}>
            <Text
              style={{
                fontSize: 30,
                fontWeight: 600,
                lineHeight: 40,
                color: colors.OnSurface,
                textAlign: "center",
              }}
            >
              Password vergessen?
            </Text>
            <Text
              style={{
                fontSize: 16,
                lineHeight: 20,
                textAlign: "center",
                color: colors.OnSurfaceVariant,
              }}
            >
              Gib deine E-Mail-Adresse ein, und wir senden dir einen Link zum
              Zurücksetzen deines Passworts.
            </Text>
          </View>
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
        <View style={{ width: "100%", gap: 8 }}>
          <TFButton
            onPress={() => {
              router.push("/forgot_password/confirm");
            }}
            title="Passwort zurücksetzen"
            isFullWidth
            type="filled"
          />
          <TFButton
            onPress={() => {
              router.push("/login");
            }}
            title="zurück zum Login"
            type="text"
            textColor={colors.Secondary}
            isFullWidth
            icon={BackIcon}
          />
        </View>
      </View>
    </View>
  );
}
