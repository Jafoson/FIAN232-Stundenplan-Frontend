import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { ScheduleItem } from "../../../utils/overlappingSchedule";
import { calculateTimeDifference } from "../../../utils/date";
import { getLatestEndDate } from "../../../utils/schedule";
import ScheduleDayItem from "./ScheduleDayItem";
import { FlashList } from "@shopify/flash-list";
import { ScheduleItemDTO } from "../../../dto/response/ScheduleDTO";

interface IColumnGenerator {
  items: ScheduleItemDTO[];
  maxGeneratedColumns: number;
}

const ColumnGenerator = ({
  items,
  maxGeneratedColumns = 5,
}: IColumnGenerator) => {
  const startDate = new Date(items[0].startdate);
  const endDate = getLatestEndDate(items);
  const maxColumn = Math.max(...items.map((item) => item.column ?? 0));
  const maxColumnCount =
    maxColumn > maxGeneratedColumns ? maxGeneratedColumns : maxColumn;

  return (
    <View
      style={{
        flexDirection: "row",
        height: calculateTimeDifference(startDate, endDate) * 1.4,
        width: "100%",
      }}
    >
      {Array.from({ length: maxColumnCount }, (_, columnIndex) => {
        const filteredItems = items.filter(
          (item) => item.column === columnIndex + 1
        );

        return (
          <View
            key={`column-${columnIndex}`} // 🛠️ Eindeutiger Schlüssel für jede Spalte
            style={{
              flex: 1,
              height: "100%",
            }}
          >
            <FlashList
              estimatedItemSize={50}
              keyExtractor={(item, index) =>
                `column-${columnIndex}-item-${item.id || index}`
              }
              scrollEnabled={false}
              data={filteredItems}
              renderItem={({ item, index }) => (
                <View key={`column-${columnIndex}-item-${index}`}>
                  {/* Abstand zwischen den Elementen */}
                  <View
                    style={{
                      height:
                        calculateTimeDifference(
                          index === 0
                            ? startDate
                            : new Date(filteredItems[index - 1].enddate),
                          new Date(item.startdate)
                        ) * 1.4,
                    }}
                  />
                  {/* Rendern des ScheduleDayItem */}
                  <ScheduleDayItem item={item} />
                </View>
              )}
            />
          </View>
        );
      })}
    </View>
  );
};

export default ColumnGenerator;

const styles = StyleSheet.create({});
