import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";

const ScheduleDayList = () => {
  const data = [
    {
      startDate: new Date("2024-12-19T07:30:00"),
      endDate: new Date("2024-12-19T09:00:00"),
      name: "FTHI",
      teacher: "JE",
      room: "C212",
      iconName: "flash",
      id: "1",
    },
    {
      startDate: new Date("2024-12-19T09:20:00"),
      endDate: new Date("2024-12-19T10:05:00"),
      name: "DEKO",
      teacher: "GK",
      room: "C112",
      iconName: "book",
      id: "2",
    },
    {
      startDate: new Date("2024-12-19T10:05:00"),
      endDate: new Date("2024-12-19T10:50:00"),
      name: "PO",
      teacher: "GK",
      room: "C112",
      iconName: "chart",
      id: "3",
    },
    {
      startDate: new Date("2024-12-19T11:10:00"),
      endDate: new Date("2024-12-19T12:40:00"),
      name: "FTHI",
      teacher: "SE",
      room: "C212",
      iconName: "flash",
      id: "4",
    },
    {
      startDate: new Date("2024-12-19T13:00:00"),
      endDate: new Date("2024-12-19T15:25:00"),
      name: "FTHI",
      teacher: "ML",
      room: "C112",
      iconName: "flash",
      id: "5",
    },
  ];
  return (
    <View>
      <FlatList
        data={data}
        renderItem={() => <Text>Test</Text>}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default ScheduleDayList;

const styles = StyleSheet.create({});
