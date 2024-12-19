import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ThemeContext from "../../../context/ThemeContext";
import TimeLineItem, { TimeLineItemProps } from "./TimeLineItem";
import {
  setUniversalTime,
  calculateTimeDifference,
  formatTime,
} from "../../../utils/date";

const TimeLineList = () => {
  const { colors } = useContext(ThemeContext);

  // Funktion zur Formatierung der Zeit

  const data = [
    {
      startDate: setUniversalTime("07:30"),
      endDate: setUniversalTime("08:15"),
      name: "1",
      isPause: false,
    },
    {
      startDate: setUniversalTime("08:15"),
      endDate: setUniversalTime("09:00"),
      name: "2",
      isPause: false,
    },
    {
      startDate: setUniversalTime("09:00"),
      endDate: setUniversalTime("09:20"),
      isPause: true,
    },
    {
      startDate: setUniversalTime("09:20"),
      endDate: setUniversalTime("10:05"),
      name: "3",
      isPause: false,
    },
    {
      startDate: setUniversalTime("10:05"),
      endDate: setUniversalTime("10:50"),
      name: "4",
      isPause: false,
    },
    {
      startDate: setUniversalTime("10:50"),
      endDate: setUniversalTime("11:10"),
      isPause: true,
    },
    {
      startDate: setUniversalTime("11:10"),
      endDate: setUniversalTime("11:55"),
      name: "5",
      isPause: false,
    },
    {
      startDate: setUniversalTime("11:55"),
      endDate: setUniversalTime("12:40"),
      name: "6",
      isPause: false,
    },
    {
      startDate: setUniversalTime("12:40"),
      endDate: setUniversalTime("13:00"),
      isPause: true,
    },
    {
      startDate: setUniversalTime("13:00"),
      endDate: setUniversalTime("13:45"),
      name: "7",
      isPause: false,
    },
    {
      startDate: setUniversalTime("13:45"),
      endDate: setUniversalTime("14:30"),
      name: "8",
      isPause: false,
    },
    {
      startDate: setUniversalTime("14:30"),
      endDate: setUniversalTime("14:40"),
      isPause: true,
    },
    {
      startDate: setUniversalTime("14:40"),
      endDate: setUniversalTime("15:25"),
      name: "9",
      isPause: false,
    },
  ];

  return (
    <View style={{ width: 75 }}>
      <FlatList
        data={data}
        renderItem={({ item, index }) => {
          const isLastItem = index === data.length - 1; // Prüfen, ob es das letzte Item ist
          const nextItem = !isLastItem ? data[index + 1] : null; // Nächstes Item

          return (
            <View>
              {/* Aktuelles Item */}
              {item.isPause ? (
                <View
                  style={{
                    backgroundColor: colors.SurfaceContainerHigh,
                    height:
                      calculateTimeDifference(item.startDate, item.endDate) *
                      1.4,
                  }}
                />
              ) : (
                <TimeLineItem item={item as TimeLineItemProps} />
              )}

              {/* Divider-Logik */}
              {!isLastItem &&
                !item.isPause &&
                nextItem &&
                !nextItem.isPause && (
                  <View
                    style={{
                      marginLeft: 8,
                      marginRight: 4,
                      height: 1,
                      borderRadius: 5,
                      backgroundColor: colors.OutlineVariant,
                    }}
                  />
                )}
            </View>
          );
        }}
        keyExtractor={(item, index) =>
          item.startDate.toISOString() + item.endDate.toISOString() + index
        }
      />
    </View>
  );
};

export default TimeLineList;
