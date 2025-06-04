import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import TFAppBar from "../components/appBar/TFAppBar";
import SearchIcon from "../assets/svgs/SearchIcon";
import ThemeContext from "../context/ThemeContext";

export default function SchedulePage() {
  const { colors } = useContext(ThemeContext);
  return (
    <View>
      <TFAppBar
        title="August 2024"
        actions={[
          <SearchIcon height={24} width={24} color={colors.OnSurface} />,
        ]}
      />
      <Text>SchedulePage</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
