import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Slot } from "expo-router";
import TFAppBar from "../../../components/appBar/TFAppBar";
import DayPageSelection from "../../../components/weekPicker/WeekPicker";
import { DateProvider, useDateContext } from "../../../context/DateContext";

export default function _layout() {
  return (
    <DateProvider>
      <DateLayout />
    </DateProvider>
  );
}

function DateLayout() {
  const { date } = useDateContext();
  return (
    <View>
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({});
