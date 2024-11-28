import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Slot } from "expo-router";
import TFAppBar from "../../../components/appBar/TFAppBar";
import DayPageSelection from "../../../components/weekPicker/WeekPicker";

export default function _layout() {
  return (
    <View>
      <TFAppBar title="August 2024" />
      <DayPageSelection />
      <Slot />
      <Text>_layout</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
