import { StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import { calculateTimeDifference } from "../../../utils/date";
import ThemeContext from "../../../context/ThemeContext";

export type TimeLineItemProps = {
  startDate: Date;
  endDate: Date;
  name?: string;
  isPause: boolean;
};

interface ITimeLineItem {
  item: TimeLineItemProps;
}

const TimeLineItem = ({ item }: ITimeLineItem) => {
  const { colors } = useContext(ThemeContext);
  return (
    <View
      style={{
        height: calculateTimeDifference(item.startDate, item.endDate) * 1.4,
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text style={{ color: colors.OnSurfaceVariant, fontSize: 14 }}>
        {item.startDate.toLocaleTimeString("de-DE", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
      <Text
        style={{ color: colors.OnSurface, fontWeight: "600", fontSize: 16 }}
      >
        {item.name}
      </Text>
      <Text style={{ color: colors.OnSurfaceVariant, fontSize: 14 }}>
        {item.endDate.toLocaleTimeString("de-DE", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
    </View>
  );
};

export default TimeLineItem;

const styles = StyleSheet.create({});
