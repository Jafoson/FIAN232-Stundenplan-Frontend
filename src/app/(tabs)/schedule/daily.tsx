import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import TFAppBar from "../../../components/appBar/TFAppBar";
import { useDateContext } from "../../../context/DateContext";
import DayPicker from "../../../components/weekPicker/DayPicker";
import TimeLineList from "../../../components/weekPicker/timeLine/TimeLineList";
import ThemeContext from "../../../context/ThemeContext";
import ScheduleDayList from "../../../components/weekPicker/scheduleDay/ScheduleDayList";

export default function daily() {
  const { date } = useDateContext();
  const { colors } = useContext(ThemeContext);
  return (
    <View>
      <TFAppBar
        title={date.toLocaleDateString("de-DE", {
          month: "long",
          year: "numeric",
        })}
      />
      <DayPicker
        onNextDay={() => {}}
        onPreviousDay={() => {}}
        selectDayItem={() => {}}
      />
      <View
        style={{
          flexDirection: "row",
          height: "100%",
          overflowX: "hidden",
          overflowY: "scroll",
        }}
      >
        <TimeLineList />
        <View
          style={{
            position: "sticky",
            height: "100%",
            width: 1,
            backgroundColor: colors.Outline,
            borderRadius: 5,
            marginBottom: 8,
          }}
        />
        <ScheduleDayList />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
