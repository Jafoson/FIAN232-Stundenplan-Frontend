import { Text, View, StyleSheet, FlatList, Animated } from "react-native";
import React, { useContext, useRef, useState, useEffect } from "react";
import Searchbar, { SearchbarRef } from "../components/inputs/Searchbar";
import ThemeContext from "../context/ThemeContext";
import ListTile from "../components/lists/ListTile";
import TFButton from "../components/buttons/TFButton";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const schoolData = [
  {
    name: "BBS 2 - Wolfsburg",
    apiURL: "http://localhost:9090",
    imgURL: "https://bbs2wob.de/iserv/logo/logo.jpg",
    location: "Wolfsburg",
  },
  {
    name: "BBS 1 - Wolfsburg",
    apiURL: "http://192.168.0.45:9090",
    location: "Wolfsburg",
  },
];

export default function SchoolSwitchScreen() {
  const { colors, theme, toggleTheme } = useContext(ThemeContext);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState(schoolData);
  const router = useRouter();

  const inputRef = useRef<SearchbarRef>(null);

  useEffect(() => {
    const filtered = schoolData.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchQuery]);

  const handleSearch = (text: React.SetStateAction<string>) => {
    setSearchQuery(text);
  };

  const removeFocus = () => {
    if (inputRef.current) {
      inputRef.current?.blur();
      // inputRef.current?.clear();
    } else {
    }
  };

  const handleSchoolSelect = async (apiURL: string) => {
    try {
      await AsyncStorage.setItem("baseURL", apiURL);
      const base = await AsyncStorage.getItem("baseURL");
      console.log("baseURL", base);
      axios.defaults.baseURL = apiURL;

      router.push("/login");
    } catch (error) {
      console.error("Fehler beim Speichern der API-URL:", error);
    }
  };

  return (
    <Animated.View
      style={[styles.innerContainer, { paddingTop: isSearchFocused ? 0 : 32 }]}
    >
      <Animated.Image
        source={require("../assets/images/logos/logo.png")}
        style={[styles.image, { display: isSearchFocused ? "none" : "flex" }]}
      />
      <View
        style={{
          ...styles.innerinnerContainer,
        }}
      >
        <Text
          style={{
            ...styles.title,
            color: colors.OnBackground,
            display: isSearchFocused ? "none" : "flex",
          }}
        >
          Wähle deine Schule aus
        </Text>
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            flex: 0,
            maxWidth: "100%",
          }}
        >
          <Searchbar
            ref={inputRef}
            onChangeText={handleSearch}
            onFocusChange={(isFocused) => setIsSearchFocused(isFocused)}
          />
          {isSearchFocused ? (
            <TFButton
              type="text"
              textColor={colors.Error}
              title="Abbrechen"
              onPress={() => {
                removeFocus();
              }}
            />
          ) : null}
        </View>
        <FlatList
          data={filteredData}
          renderItem={({ item }) => (
            <ListTile
              imgURL={item.imgURL}
              onPress={() => handleSchoolSelect(item.apiURL)}
              title={item.name}
            />
          )}
          keyExtractor={(item) => item.name}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  innerContainer: {
    paddingHorizontal: 16,
    gap: 40,
    paddingTop: 32,
    flex: 1,
    alignItems: "center",
  },
  innerinnerContainer: {
    gap: 8,
    flex: 1,
    alignItems: "center",
    width: "100%",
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
