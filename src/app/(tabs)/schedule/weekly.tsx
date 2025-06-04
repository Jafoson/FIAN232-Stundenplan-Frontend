import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
  RefreshControl,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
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

// Hilfsfunktion zum Berechnen des Montags
const getMonday = (currentDate: Date): Date => {
  const d = new Date(currentDate);
  const day = d.getDay(); // Sonntag = 0, Montag = 1, ...
  const diff = day === 0 ? -6 : 1 - day; // Verschiebung zum Montag
  d.setDate(d.getDate() + diff);
  return d;
};

export default function weekly() {
  const {
    date,
    setSelectedDate,
    isLoading,
    error,
    scheduleData,
    refreshSchedule,
  } = useDateContext();
  const { colors } = useContext(ThemeContext);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refreshSchedule();
    setRefreshing(false);
  }, [refreshSchedule]);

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
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.Primary]}
          />
        }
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
            {isLoading ? (
              <ActivityIndicator
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
                size="large"
                color={colors.Primary}
              />
            ) : error ? (
              <Text>{error}</Text>
            ) : (
              Array.from({ length: 5 }).map((_, index) => {
                // Berechne das Datum für jeden Tag, beginnend mit Montag
                const monday = getMonday(date);
                const currentDate = new Date(monday);
                currentDate.setDate(monday.getDate() + index); // 0 = Montag, 1 = Dienstag, etc.

                // Formatiere das aktuelle Datum im YYYY-MM-DD Format
                const currentDateStr = currentDate.toISOString().split("T")[0];

                // Finde die scheduleData für den aktuellen Tag
                const daySchedule = scheduleData?.find((item) => {
                  const itemDate = new Date(item.data[0].startdate);
                  const itemDateStr = itemDate.toISOString().split("T")[0];

                  return itemDateStr === currentDateStr;
                });

                return daySchedule?.data ? (
                  <ScheduleDayList
                    key={index}
                    item={daySchedule.data}
                    startDate={new Date(daySchedule.data[0].startdate)}
                    endDate={
                      new Date(
                        daySchedule.data[daySchedule.data.length - 1].enddate
                      )
                    }
                    pauseItem={pauseItems}
                  />
                ) : (
                  <View
                    key={index}
                    style={{
                      flex: 1,
                      backgroundColor: colors.SurfaceContainerHigh,
                      height:
                        calculateTimeDifference(
                          timeLineItems[0].startDate,
                          timeLineItems[timeLineItems.length - 1].endDate
                        ) * 1.4,
                    }}
                  />
                );
              })
            )}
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
            type="filled"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
