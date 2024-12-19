import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import IconButton from "../buttons/iconButtons/IconButton";
import BackIcon from "../../assets/svgs/BackIcon";
import { useDateContext } from "../../context/DateContext";
import NextIcon from "../../assets/svgs/NextIcon";
import ThemeContext from "../../context/ThemeContext";
import { Colors } from "../../styles/light";
import { addOpacityfromColors } from "../../utils/opacity";

interface DayPickerProps {
  selectDayItem: () => void;
  onNextDay: () => void;
  onPreviousDay: () => void;
}

const DayPicker = ({
  selectDayItem,
  onNextDay,
  onPreviousDay,
}: DayPickerProps) => {
  const { date, setSelectedDate } = useDateContext();
  const { colors } = useContext(ThemeContext);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const dateRef = useRef(date); // Ref für den aktuellen Zustand

  useEffect(() => {
    dateRef.current = date;
  }, [date]);

  // Berechne den Montag der aktuellen Woche
  const getMonday = (currentDate: Date): Date => {
    const d = new Date(currentDate);
    const day = d.getDay(); // Sonntag = 0, Montag = 1, ...
    const diff = day === 0 ? -6 : 1 - day; // Verschiebung zum Montag
    d.setDate(d.getDate() + diff);
    return d;
  };

  const monday = getMonday(new Date(date));

  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return d;
  });

  function nextDay() {
    const d = new Date(dateRef.current);
    if (d.getDay() === 5) {
      d.setDate(d.getDate() + 3);
      setSelectedDate(d);
      onNextDay();
    } else {
      d.setDate(d.getDate() + 1);
      setSelectedDate(d);
      onNextDay();
    }
  }

  function previousDay() {
    const d = new Date(dateRef.current);
    if (d.getDay() === 1) {
      d.setDate(d.getDate() - 3);
      setSelectedDate(d);
      onPreviousDay();
    } else {
      d.setDate(d.getDate() - 1);
      setSelectedDate(d);
      onPreviousDay();
    }
  }

  const startInterval = (callback: () => void) => {
    stopInterval(); // Alte Intervalle stoppen
    intervalRef.current = setInterval(callback, 120); // Intervall starten
  };

  const stopInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <View style={styles.container}>
      <IconButton
        icon={BackIcon}
        iconColor={colors.OnBackground}
        padding={6}
        onPress={() => previousDay()}
        onLongPress={() => startInterval(() => previousDay())}
        onPressOut={stopInterval}
      />
      <View>
        <FlatList
          data={dates}
          renderItem={({ item }) => (
            <DayRenderItem
              dateItem={item}
              colors={colors}
              selectDayItem={selectDayItem}
            />
          )}
          keyExtractor={(item) => item.toISOString()}
          horizontal
          scrollEnabled={false}
        />
      </View>
      <IconButton
        icon={NextIcon}
        iconColor={colors.OnBackground}
        padding={6}
        onPress={() => nextDay()}
        onLongPress={() => startInterval(() => nextDay())}
        onPressOut={stopInterval}
      />
    </View>
  );
};

const DayRenderItem = ({
  dateItem,
  colors,
  selectDayItem,
}: {
  dateItem: Date;
  colors: Colors;
  selectDayItem: () => void;
}) => {
  const { date, today, setSelectedDate } = useDateContext();
  const [pressed, setPressed] = React.useState(false);

  return (
    <TouchableOpacity
      style={{
        ...styles.dateContainer,
        backgroundColor: pressed
          ? addOpacityfromColors(colors.OnBackground, 0.12)
          : "transparent",
      }}
      activeOpacity={1}
      onPress={() => {
        setSelectedDate(dateItem);
        selectDayItem();
      }}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
    >
      <Text
        style={{
          ...styles.weekDayText,
          color: colors.OnBackground,
          fontWeight:
            dateItem.toLocaleDateString("de-DE", {
              year: "numeric",
              day: "numeric",
              month: "numeric",
            }) ===
            date.toLocaleDateString("de-DE", {
              year: "numeric",
              day: "numeric",
              month: "numeric",
            })
              ? "600"
              : "normal",
        }}
      >
        {dateItem.toLocaleDateString("de-DE", { weekday: "short" })}
      </Text>
      <View
        style={{
          height: 38,
          width: 38,
          borderRadius: 6,
          padding: 1,
          backgroundColor:
            dateItem.toLocaleDateString("de-DE", {
              year: "numeric",
              day: "numeric",
              month: "numeric",
            }) ===
            today.toLocaleDateString("de-DE", {
              year: "numeric",
              day: "numeric",
              month: "numeric",
            })
              ? colors.Secondary
              : dateItem.toLocaleDateString("de-DE", {
                  year: "numeric",
                  day: "numeric",
                  month: "numeric",
                }) ===
                date.toLocaleDateString("de-DE", {
                  year: "numeric",
                  day: "numeric",
                  month: "numeric",
                })
              ? colors.Secondary
              : "transparent",
        }}
      >
        <View
          style={{
            borderWidth:
              dateItem.toLocaleDateString("de-DE", {
                year: "numeric",
                day: "numeric",
                month: "numeric",
              }) ===
              today.toLocaleDateString("de-DE", {
                year: "numeric",
                day: "numeric",
                month: "numeric",
              })
                ? 1
                : 0,
            borderColor: colors.Background,
            backgroundColor:
              dateItem.toLocaleDateString("de-DE", {
                year: "numeric",
                day: "numeric",
                month: "numeric",
              }) ===
              date.toLocaleDateString("de-DE", {
                year: "numeric",
                day: "numeric",
                month: "numeric",
              })
                ? colors.Secondary
                : colors.Background,
            borderRadius: 6,
          }}
        >
          <View
            style={{
              ...styles.dayContainer,
              backgroundColor:
                dateItem.toLocaleDateString("de-DE", {
                  year: "numeric",
                  day: "numeric",
                  month: "numeric",
                }) ===
                date.toLocaleDateString("de-DE", {
                  year: "numeric",
                  day: "numeric",
                  month: "numeric",
                })
                  ? pressed
                    ? addOpacityfromColors(colors.OnSecondary, 0.12)
                    : "transparent"
                  : pressed
                  ? addOpacityfromColors(colors.OnBackground, 0.12)
                  : "transparent",
            }}
          >
            <Text
              style={{
                ...styles.dayNumber,
                color:
                  dateItem.toLocaleDateString("de-DE", {
                    year: "numeric",
                    day: "numeric",
                    month: "numeric",
                  }) ===
                  date.toLocaleDateString("de-DE", {
                    year: "numeric",
                    day: "numeric",
                    month: "numeric",
                  })
                    ? colors.OnSecondary
                    : colors.OnSurface,
              }}
            >
              {dateItem.toLocaleDateString("de-DE", { day: "2-digit" })}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DayPicker;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  dateContainer: {
    alignItems: "center",
    gap: 4,
    borderRadius: 8,
    paddingVertical: 2,
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  dayContainer: {
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: "600",
  },
  weekDayText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
