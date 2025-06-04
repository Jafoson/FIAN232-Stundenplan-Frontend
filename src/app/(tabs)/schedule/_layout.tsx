import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Slot } from "expo-router";
import TFAppBar from "../../../components/appBar/TFAppBar";
import DayPageSelection from "../../../components/weekPicker/WeekPicker";
import { DateProvider, useDateContext } from "../../../context/DateContext";
import { PopupProvider } from "../../../context/PopupContext";

export default function _layout() {
  return (
    <DateProvider>
      <PopupProvider>
        <DateLayout />
      </PopupProvider>
    </DateProvider>
  );
}

function DateLayout() {
  return (
    <View>
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({});
