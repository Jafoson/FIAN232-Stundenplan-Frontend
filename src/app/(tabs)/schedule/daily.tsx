import { StyleSheet, Text, View } from "react-native";
import React from "react";
import TFAppBar from "../../../components/appBar/TFAppBar";
import { useDateContext } from "../../../context/DateContext";
import DayPicker from "../../../components/weekPicker/DayPicker";

export default function daily() {
  const { date } = useDateContext();
  return (
    <View>
      <TFAppBar
        title={date.toLocaleDateString("de-DE", {
          month: "long",
          year: "numeric",
        })}
      />
      <DayPicker />
    </View>
  );
}

const styles = StyleSheet.create({});
