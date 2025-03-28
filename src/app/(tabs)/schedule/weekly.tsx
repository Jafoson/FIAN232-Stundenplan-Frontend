import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import { useDateContext } from "../../../context/DateContext";
import ThemeContext from "../../../context/ThemeContext";
import TFAppBar from "../../../components/appBar/TFAppBar";
import IconButton from "../../../components/buttons/iconButtons/IconButton";
import DailyIcon from "../../../assets/svgs/DailyIcon";
import { router } from "expo-router";
import { TimeLineItemProps } from "../../../components/weekPicker/timeLine/TimeLineItem";
import { calculateTimeDifference, setUniversalTime } from "../../../utils/date";
import TimeLineList from "../../../components/weekPicker/timeLine/TimeLineList";
import DayPicker from "../../../components/weekPicker/DayPicker";
import {
  ScheduleDayItemProps,
  ScheduleDayList,
} from "../../../components/weekPicker/scheduleDay/ScheduleDayList";
import { FlashList } from "@shopify/flash-list";
import AssistChip from "../../../components/chips/AssistChip";

export default function weekly() {
  const { date, setSelectedDate } = useDateContext();
  const { colors } = useContext(ThemeContext);

  const scheduleItems: ScheduleDayItemProps[] = [
    {
      startDate: new Date("2024-12-19T07:30:00"),
      endDate: new Date("2024-12-19T09:00:00"),
      name: "ITEM1",
      teacher: "JE",
      room: "C212",
      iconName: "flash",
      id: "1",
    },
    {
      startDate: new Date("2024-12-19T09:20:00"),
      endDate: new Date("2024-12-19T11:10:00"),
      name: "HALLLO",
      teacher: "GK",
      room: "C112",
      iconName: "book",
      id: "30",
    },
    {
      startDate: new Date("2024-12-19T09:20:00"),
      endDate: new Date("2024-12-19T10:05:00"),
      name: "Item4",
      teacher: "GK",
      room: "C112",
      iconName: "book",
      id: "2",
    },
    {
      startDate: new Date("2024-12-19T10:05:00"),
      endDate: new Date("2024-12-19T10:50:00"),
      name: "Item5",
      teacher: "GK",
      room: "C112",
      iconName: "chart",
      id: "3",
    },

    {
      startDate: new Date("2024-12-19T11:10:00"),
      endDate: new Date("2024-12-19T12:40:00"),
      name: "Hallo dies ist ein langer Text muss schauen wie es aussieht",
      teacher: "SE",
      room: "C212",
      iconName: "flash",
      id: "4",
    },
    {
      startDate: new Date("2024-12-19T13:00:00"),
      endDate: new Date("2024-12-19T15:25:00"),
      name: "Item9",
      teacher: "ML",
      room: "C112",
      iconName: "flash",
      id: "5",
    },
  ];

  const timeLineItems: TimeLineItemProps[] = [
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

  const pauseItems: TimeLineItemProps[] = timeLineItems.filter(
    (item) => item.isPause === true
  );

  return (
    <View style={{ width: "100%", height: "100%" }}>
      <TFAppBar
        title={date.toLocaleDateString("de-DE", {
          month: "long",
          year: "numeric",
        })}
        actions={[
          <IconButton
            icon={DailyIcon}
            iconColor={colors.OnBackground}
            iconSize={24}
            rotate={90}
            padding={8}
            onPress={() => {
              router.push("/schedule/daily");
            }}
          />,
        ]}
      />

      <DayPicker
        selectDayItem={function (): void {}}
        onNextDay={function (): void {}}
        onPreviousDay={function (): void {}}
        isWeekPicker={true}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        style={{
          width: "100%",
        }}
      >
        <View style={{ flexDirection: "row", width: "100%" }}>
          <View>
            <TimeLineList items={timeLineItems} />
          </View>
          <View
            style={{
              height: "100%",
              width: 1,
              backgroundColor: colors.Outline,
              borderRadius: 5,
              marginBottom: 8,
            }}
          />
          <View style={{ flex: 1, flexDirection: "row" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <ScheduleDayList
                key={i}
                item={scheduleItems}
                startDate={timeLineItems[0].startDate}
                endDate={timeLineItems[timeLineItems.length - 1].endDate}
                pauseItem={pauseItems}
              />
            ))}
          </View>
          <View style={{ width: 48 }}>
            <FlashList
              estimatedItemSize={40}
              keyExtractor={(item, index) => `pause-${index}`}
              scrollEnabled={false}
              data={pauseItems}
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
                          index === 0
                            ? timeLineItems[0].startDate
                            : pauseItems[index - 1].endDate,
                          item.endDate
                        ) * 1.4,
                    }}
                  >
                    <View
                      style={{
                        height:
                          calculateTimeDifference(
                            index === 0
                              ? timeLineItems[0].startDate
                              : pauseItems[index - 1].endDate,
                            item.startDate
                          ) * 1.4,
                      }}
                    />
                    <View
                      style={{
                        height:
                          calculateTimeDifference(
                            item.startDate,
                            item.endDate
                          ) * 1.4,
                        backgroundColor: colors.SurfaceContainerHigh,
                      }}
                    >
                      {/* <Text>{maxColumn}</Text> */}
                    </View>
                  </View>
                );
              }}
            />
          </View>
        </View>
      </ScrollView>
      {date.toLocaleDateString("de-DE", {
        year: "numeric",
        day: "numeric",
        month: "numeric",
      }) !==
        new Date().toLocaleDateString("de-DE", {
          year: "numeric",
          month: "numeric",
        }) && (
        <View
          style={{
            zIndex: 100,
            position: "absolute",
            bottom: 8,
            left: "50%",
            transform: [{ translateX: "-50%" }],
          }}
        >
          <AssistChip
            title="zum aktuellen Tag"
            onClick={() => {
              setSelectedDate(new Date());
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
