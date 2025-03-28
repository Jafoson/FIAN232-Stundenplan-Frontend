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
  isDivider?: boolean;
}

const TimeLineItem = ({ item, isDivider }: ITimeLineItem) => {
  const { colors } = useContext(ThemeContext);
  return (
    <View
      style={{
        justifyContent: "space-between",
        height: calculateTimeDifference(item.startDate, item.endDate) * 1.4,
        paddingLeft: 8,
        paddingRight: 4,
      }}
    >
      <View
        style={{
          flex: 1,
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
      {isDivider && (
        <View
          style={{
            height: 1,
            borderRadius: 5,
            backgroundColor: colors.OutlineVariant,
            width: "100%",
          }}
        />
      )}
    </View>
  );
};

export default TimeLineItem;

const styles = StyleSheet.create({});
