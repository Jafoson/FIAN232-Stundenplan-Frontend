import {
  Text,
  View,
  Image,
  SafeAreaView,
  StyleSheet,
  FlatList,
  Button,
} from "react-native";
import React, { Component, useContext } from "react";
import Searchbar from "../components/inputs/Searchbar";
import NextIcon from "../assets/svgs/NextIcon";
import ThemeContext from "../context/ThemeContext";
import ListTile from "../components/lists/ListTile";

export default function SchoolSwitchScreen() {
  const { colors, theme, toggleTheme } = useContext(ThemeContext);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Image
          source={require("../assets/images/logos/logo.png")}
          style={styles.image}
        />
        <View style={styles.innerinnerContainer}>
          <Text style={{ ...styles.title, color: colors.OnBackground }}>
            Wähle deine Schule aus
          </Text>
          <Searchbar onChangeText={() => {}} />
          <FlatList
            data={[
              {
                name: "BBS 2 - Wolfsburg",
                apiURL: "https://api.example.com",
                imgURL: "https://bbs2wob.de/iserv/logo/logo.jpg",
                location: "Wolfsburg",
              },
              {
                name: "Schule 2",
                apiURL: "https://api.example.com",
                location: "Berlin",
              },
              {
                name: "Schule 3",
                apiURL: "https://api.example.com",
                location: "Hamburg",
              },
              {
                name: "Schule 4",
                apiURL: "https://api.example.com",
                location: "Hamburg",
              },
            ]}
            renderItem={({ item }) => (
              <ListTile
                imgURL={item.imgURL}
                onPress={() => {}}
                title={item.name}
              />
            )}
          />
          <Button
            title="toggle to dark/light"
            onPress={() => {
              toggleTheme(theme === "dark" ? "light" : "dark");
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 16,
  },

  innerContainer: {
    gap: 40,
    paddingTop: 32,
    flex: 1,
    alignItems: "center",
  },

  innerinnerContainer: {
    gap: 8,
    flex: 1,
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    lineHeight: 28,
  },

  image: {
    height: 256,
    aspectRatio: 1,
  },
});
