import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ScheduleDayItem from "./ScheduleDayItem";
import {
  assignColumnsAndGroups,
  ScheduleItem,
} from "../../../utils/overlappingSchedule";
import { calculateTimeDifference } from "../../../utils/date";
import ColumnGenerator from "./ColumnGenerator";
import { getLatestEndDate } from "../../../utils/schedule";
import ThemeContext from "../../../context/ThemeContext";
import { FlashList } from "@shopify/flash-list";
import {
  ScheduleItemDTO,
  ScheduleResponseDTO,
} from "../../../dto/response/ScheduleDTO";

export type ScheduleDayItemProps = {
  startDate: Date;
  endDate: Date;
  name: string;
  teacher: string;
  room: string;
  iconName: string;
  id: string;
};

export type PauseItemProps = {
  startDate: Date;
  endDate: Date;
};

interface IScheduleDayItem {
  item: ScheduleItemDTO[];
  startDate: Date;
  endDate: Date;
  pauseItem: PauseItemProps[];
}

export const ScheduleDayList = ({
  item,
  startDate,
  endDate,
  pauseItem,
}: IScheduleDayItem) => {
  const overlappingSchedule = assignColumnsAndGroups(item);
  const { colors } = useContext(ThemeContext);
  const [width, setWidth] = React.useState(0);
  const [maxColumn, setMaxColumn] = React.useState(0);

  const onLayout = (event: { nativeEvent: { layout: { width: any } } }) => {
    const { width } = event.nativeEvent.layout;
    setWidth(width);
  };

  React.useEffect(() => {
    setMaxColumn(Math.floor(width / 30.0) === 0 ? 1 : Math.floor(width / 30.0));
  }, [overlappingSchedule]);

  return (
    <View
      onLayout={onLayout}
      style={{
        flex: 1,
        position: "relative",
        height:
          calculateTimeDifference(
            new Date(overlappingSchedule[0][0].startdate),
            getLatestEndDate(
              overlappingSchedule[overlappingSchedule.length - 1]
            )
          ) * 1.4,
      }}
    >
      {/* 🟦 Pause-Items */}
      <View style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
        <FlashList
          estimatedItemSize={40}
          keyExtractor={(item, index) => `pause-${index}`}
          scrollEnabled={false}
          data={pauseItem}
          // style={{
          //   position: "absolute",
          //   top: 0,
          //   left: 0,
          //   right: 0,
          //   bottom: 0,
          // }}
          renderItem={({ item, index }) => {
            return (
              <View
                key={`pause-${index}`}
                style={{
                  height:
                    calculateTimeDifference(
                      index === 0 ? startDate : pauseItem[index - 1].endDate,
                      item.endDate
                    ) * 1.4,
                }}
              >
                <View
                  style={{
                    height:
                      calculateTimeDifference(
                        index === 0 ? startDate : pauseItem[index - 1].endDate,
                        item.startDate
                      ) * 1.4,
                  }}
                />
                <View
                  style={{
                    height:
                      calculateTimeDifference(item.startDate, item.endDate) *
                      1.4,
                    backgroundColor: colors.Surface,
                  }}
                >
                  {/* <Text>{maxColumn}</Text> */}
                </View>
              </View>
            );
          }}
        />
      </View>

      {/* 🟦 Overlapping Schedule */}
      {overlappingSchedule.map((row, rowIndex) => {
        return (
          <View key={`row-${rowIndex}`}>
            {/* Abstand zwischen den Zeilen */}
            <View
              style={{
                height:
                  rowIndex === 0
                    ? calculateTimeDifference(
                        startDate,
                        new Date(row[0].startdate)
                      ) * 1.4
                    : calculateTimeDifference(
                        getLatestEndDate(overlappingSchedule[rowIndex - 1]),
                        new Date(row[0].startdate)
                      ) * 1.4,
              }}
            />

            {/* Rendern der Zeile */}
            {!row[0].hasOverlap && row[0].column === 1 ? (
              <FlatList
                keyExtractor={(item, index) => `row-${rowIndex}-item-${index}`}
                scrollEnabled={false}
                // style={{
                //   height:
                //     calculateTimeDifference(
                //       row[0].startDate,
                //       row[row.length - 1].endDate
                //     ) * 1.4,
                // }}
                data={row}
                renderItem={({ item, index }) => (
                  <ScheduleDayItem
                    key={`row-${rowIndex}-item-${index}`}
                    item={item}
                  />
                )}
              />
            ) : (
              <ColumnGenerator
                key={`column-${rowIndex}`}
                items={row}
                maxGeneratedColumns={maxColumn}
              />
            )}
          </View>
        );
      })}
    </View>
  );
};

// TODO setze die Werte in einer constance seperat in einer Datei
