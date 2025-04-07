import { View, Text } from "react-native";
import React from "react";
import TFButton from "../../components/buttons/TFButton";
import { useAuth } from "../../context/AuthContext";
export default function homework() {
  const { logout } = useAuth();
  return (
    <View>
      <Text>homework</Text>
      <TFButton
        title="Logout"
        onPress={() => {
          console.log("Logout");
          logout();
        }}
      />
    </View>
  );
}
