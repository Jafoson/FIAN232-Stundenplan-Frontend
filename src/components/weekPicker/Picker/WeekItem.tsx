import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

interface IWeekItem {
  item: Date;
}

export default function WeekItem({ item }: IWeekItem) {
  return (
    <TouchableOpacity style={styles.dateContainer}>
      <Text style={styles.weekDayText}>
        {item.toLocaleDateString("de-DE", { weekday: "short" })}
      </Text>
      <View
        style={{
          height: 38,
          width: 38,
          borderRadius: 6,
          padding: 1,
        }}
      >
        <View style={styles.dayContainer}>
          <Text>{item.toLocaleDateString("de-DE", { day: "2-digit" })}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  dateContainer: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    borderRadius: 8,
    paddingVertical: 2,
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  dayContainer: {
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: "600",
  },
  weekDayText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
