import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ThemeContext from "../../../context/ThemeContext";
import TimeLineItem, { TimeLineItemProps } from "./TimeLineItem";
import { calculateTimeDifference } from "../../../utils/date";

interface ITimeLineList {
  items: TimeLineItemProps[];
}

const TimeLineList = ({ items }: ITimeLineList) => {
  const { colors } = useContext(ThemeContext);

  return (
    <View style={{ width: 75 }}>
      <FlatList
        scrollEnabled={false}
        data={items}
        renderItem={({ item, index }) => {
          const isLastItem = index === items.length - 1; // Prüfen, ob es das letzte Item ist
          const nextItem = !isLastItem ? items[index + 1] : null; // Nächstes Item

          return (
            <View>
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
                <TimeLineItem
                  item={item as TimeLineItemProps}
                  isDivider={
                    !isLastItem &&
                    !item.isPause &&
                    nextItem &&
                    !nextItem.isPause
                      ? true
                      : false
                  }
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
