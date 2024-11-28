import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import IconButton from "../buttons/iconButtons/IconButton";
import BackIcon from "../../assets/svgs/BackIcon";
import NextIcon from "../../assets/svgs/NextIcon";
import ThemeContext from "../../context/ThemeContext";

enum EDay {
  "So",
  "Mo",
  "Di",
  "Mi",
  "Do",
  "Fr",
  "Sa",
}

const DayPageSelection = () => {
  const date = [
    new Date(2024, 10, 18),
    new Date(2024, 10, 19),
    new Date(2024, 10, 20),
    new Date(2024, 10, 21),
    new Date(2024, 10, 22),
  ];
  return (
    <View
      style={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 8,
        gap: 10,
        flexDirection: "row",
      }}
    >
      <View>
        <IconButton icon={BackIcon} iconSize={28} />
      </View>
      <View style={{ flexDirection: "row", paddingBottom: 8, gap: 10 }}>
        {date.map((item) => {
          return <DayItem item={item} />;
        })}
      </View>
      <View>
        <IconButton icon={NextIcon} iconSize={28} />
      </View>
    </View>
  );
};

const DayItem = ({ item }: { item: Date }) => {
  const { colors } = useContext(ThemeContext);
  return (
    <View>
      <View style={styles.dayInnerContainer}>
        <Text style={styles.dayDay}>{EDay[item.getDay()]}</Text>
        <View
          style={[
            styles.dayDateContainer,
            { backgroundColor: colors.Secondary },
          ]}
        >
          <Text style={[styles.dayDateTitle, { color: colors.OnSecondary }]}>
            {item.getDate()}
          </Text>
        </View>
      </View>
    </View>
  );
};
export default DayPageSelection;

const styles = StyleSheet.create({
  dayInnerContainer: {
    width: 32,
    alignItems: "center",
  },
  dayDay: {
    fontSize: 15,
    letterSpacing: 0.2,
    lineHeight: 20,
    textAlign: "center",
    fontWeight: "400",
  },
  dayDateContainer: {
    width: 32,
    aspectRatio: 1,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  dayDateTitle: {
    fontSize: 18,
    fontWeight: "500",
  },
});
