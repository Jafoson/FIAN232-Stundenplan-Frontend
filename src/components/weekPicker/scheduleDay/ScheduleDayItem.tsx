import { StyleSheet, Text, View } from "react-native";
import React, { useContext, useLayoutEffect, useRef, useState } from "react";
import { ScheduleDayItemProps } from "./ScheduleDayList";
import NextIcon from "../../../assets/svgs/NextIcon";
import ThemeContext from "../../../context/ThemeContext";
import TeacherIcon from "../../../assets/svgs/TeacherIcon";
import DoorIcon from "../../../assets/svgs/DoorIcon";
import { calculateTimeDifference } from "../../../utils/date";

interface IScheduleDayItem {
  item: ScheduleDayItemProps;
}

const ScheduleDayItem = ({ item }: IScheduleDayItem) => {
  const { colors } = useContext(ThemeContext);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const onLayout = (event: {
    nativeEvent: { layout: { x: any; y: any; height: any; width: any } };
  }) => {
    const { x, y, height, width } = event.nativeEvent.layout;
    setWidth(width);
    setHeight(height);
  };

  return (
    <View
      onLayout={onLayout}
      style={{
        // backgroundColor: "red",
        padding: 4,
        height: calculateTimeDifference(item.startDate, item.endDate) * 1.4,
        flex: 1,
      }}
    >
      <View
        style={{
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: width > 70 ? 12 : 4,
          paddingVertical: height > 40 ? 8 : 4,
          borderRadius: 6,
          backgroundColor: colors.PrimaryContainer,
          shadowOpacity: 0.2,
          shadowRadius: 2,
          shadowOffset: { width: 0, height: 1 },
          shadowColor: colors.Shadow,
          elevation: 2,
          overflow: "hidden",
        }}
      >
        <Text style={{ fontSize: 8, color: colors.Error }}>
          {/* {item.startDate.toLocaleString()} */}
          {/* {width} */}
          {/* {height} */}
        </Text>
        <View
          style={{
            width: "100%",
            flexDirection: width > 150 ? "row" : "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: height > 80 ? 10 : 2,
          }}
        >
          <View
            style={{
              overflow: "hidden",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              flex: width > 150 ? 1 : 0,
            }}
          >
            {width > 249 && (
              <NextIcon
                height={32}
                width={32}
                color={colors.OnPrimaryContainer}
              />
            )}
            <Text
              numberOfLines={height > 80 ? 3 : 2}
              style={{
                textAlign: width > 150 ? "left" : "center",
                flex: 1,
                textOverflow: "ellipsis",
                fontSize: width < 60 ? 12 : height > 80 ? 16 : 12,
                fontWeight: "600",
                color: colors.OnPrimaryContainer,
              }}
            >
              {item.name}
            </Text>
          </View>
          {width > 80 && height > 40 && (
            <View style={{ alignItems: "flex-end", gap: height > 80 ? 4 : 2 }}>
              <View
                style={{
                  flexDirection: "row",
                  gap: height > 80 ? 4 : 2,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: height > 80 ? 12 : 10,
                    color: colors.OnPrimaryContainer,
                  }}
                >
                  {item.teacher}
                </Text>
                <TeacherIcon
                  height={height > 80 ? 14 : 10}
                  width={height > 80 ? 14 : 10}
                  color={colors.OnPrimaryContainer}
                />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: height > 80 ? 4 : 2,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: height > 80 ? 12 : 10,
                    color: colors.OnPrimaryContainer,
                  }}
                >
                  {item.room}
                </Text>
                <DoorIcon
                  height={height > 80 ? 14 : 10}
                  width={height > 80 ? 14 : 10}
                  color={colors.OnPrimaryContainer}
                />
              </View>
            </View>
          )}
        </View>
        <Text style={{ fontSize: 8, color: colors.Error }}>
          {/* {item.endDate.toLocaleString()} */}
        </Text>
      </View>
    </View>
  );
};

export default ScheduleDayItem;

const styles = StyleSheet.create({});
