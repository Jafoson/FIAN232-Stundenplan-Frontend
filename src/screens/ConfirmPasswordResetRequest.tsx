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
import ThemeContext from "../context/ThemeContext";
import BackIcon from "../assets/svgs/BackIcon";
import SendMailIcon from "../assets/svgs/SendMailIcon";

export default function ConfirmPasswortResetScreen() {
  const { colors } = useContext(ThemeContext);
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
          }}
        >
          <View style={{ width: "100%", alignItems: "center" }}>
            <SendMailIcon height={256} width={256} color={colors.Secondary} />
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
                Reset Link gesendet
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  lineHeight: 20,
                  textAlign: "center",
                  color: colors.OnSurfaceVariant,
                }}
              >
                Wir haben dir eine E-Mail mit einem Link zum Zurücksetzen deines
                Passwordes gesendet.
              </Text>
            </View>
          </View>
        </View>
        <View style={{ width: "100%", gap: 8 }}>
          <TFButton
            onPress={() => {
              router.replace("/login");
            }}
            title="Zurück zum Login"
            isFullWidth
            type="filled"
          />
        </View>
      </View>
    </View>
  );
}
