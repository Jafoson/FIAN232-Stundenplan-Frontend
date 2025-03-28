import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import { useDateContext } from "../../context/DateContext";
import ThemeContext from "../../context/ThemeContext";
import WeekItem from "./Picker/WeekItem";
import IconButton from "../buttons/iconButtons/IconButton";
import BackIcon from "../../assets/svgs/BackIcon";
import NextIcon from "../../assets/svgs/NextIcon";
import { FlashList } from "@shopify/flash-list";

const WeekPicker = () => {
  const { date, setSelectedDate } = useDateContext();
  const { colors } = useContext(ThemeContext);

  const getMonday = (currentDate: Date): Date => {
    const d = new Date(currentDate);
    const day = d.getDay(); // Sonntag = 0, Montag = 1, ...
    const diff = day === 0 ? -6 : 1 - day; // Verschiebung zum Montag
    d.setDate(d.getDate() + diff);
    return d;
  };

  const monday = getMonday(new Date(date));

  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return d;
  });

  function previousDay() {
    const d = new Date(date);
    d.setDate(d.getDate() - 7);
    setSelectedDate(d);
  }

  function nextDay() {
    const d = new Date(date);
    d.setDate(d.getDate() + 7);
    setSelectedDate(d);
  }

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View style={{ width: 75, flexDirection: "row-reverse" }}>
        <IconButton
          icon={BackIcon}
          iconColor={colors.OnBackground}
          padding={6}
          onPress={() => previousDay()}
        />
      </View>
      <View
        style={{
          backgroundColor: "green",
          flex: 1,
          width: "100%",
          borderColor: "black",
          borderWidth: 1,
          flexDirection: "row",
        }}
      >
        {dates.map((item, index) => (
          <WeekItem key={index} item={item} />
        ))}
      </View>
      <View style={{ paddingRight: 16 }}>
        <IconButton
          icon={NextIcon}
          iconColor={colors.OnBackground}
          padding={6}
          onPress={() => nextDay()}
        />
      </View>
    </View>
  );
};

export default WeekPicker;

const styles = StyleSheet.create({});
