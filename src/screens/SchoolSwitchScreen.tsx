import {
  Text,
  View,
  StyleSheet,
  FlatList,
  Button,
  Animated,
} from "react-native";
import React, { useContext, useRef, useState, useEffect } from "react";
import Searchbar, { SearchbarRef } from "../components/inputs/Searchbar";
import ThemeContext from "../context/ThemeContext";
import ListTile from "../components/lists/ListTile";
import TFButton from "../components/buttons/TFButton";
import NextIcon from "../assets/svgs/NextIcon";

const schoolData = [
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
];

export default function SchoolSwitchScreen() {
  const { colors, theme, toggleTheme } = useContext(ThemeContext);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState(schoolData);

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
              onPress={() => {}}
              title={item.name}
            />
          )}
          keyExtractor={(item) => item.name}
        />
      </View>
      <Button
        title="Change to dark/light"
        onPress={() => {
          toggleTheme(
            "system" == theme ? "dark" : "dark" == theme ? "light" : "dark"
          );
        }}
      ></Button>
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
