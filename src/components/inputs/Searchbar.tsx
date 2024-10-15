import { View, TextInput, StyleSheet } from "react-native";
import React, { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";
import SearchIcon from "../../assets/svgs/SearchIcon";
import IconButton from "../buttons/iconButtons/IconButton";
import ClosedIcon from "../../assets/svgs/ClosedIcon";

export default function Searchbar({
  width = "100%",
  margin = 0,
  placeholder = "Search...",
  onChangeText = (text: string) => {},
  style = {},
  inputStyle = {},
}) {
  const { colors } = useContext(ThemeContext);
  const [isFocused, setIsFocused] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <View
      style={[
        {
          ...styles.container,
          width: typeof width === "number" ? width : "100%",
          margin: margin,
          backgroundColor: isFocused
            ? colors.SurfaceContainerLowest
            : colors.SurfaceContainerLow,
          borderWidth: isFocused ? 2 : 1,
          paddingLeft: isFocused ? 9 : 10,
          paddingRight: isFocused ? 5 : 6,
          borderColor: colors.Outline,
        },
        style, // Allows custom container styling
      ]}
    >
      <SearchIcon height={24} width={24} color={colors.OnSurface} />
      <TextInput
        value={searchQuery}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={colors.OnSurfaceVariant}
        placeholder={placeholder}
        onChangeText={(text) => {
          setSearchQuery(text);
          onChangeText(text); // Callback for text changes
        }}
        style={[styles.textField, { color: colors.OnSurface }, inputStyle]} // Allows custom text field styling
      />
      {searchQuery.length > 0 && (
        <IconButton
          onPress={() => {
            setSearchQuery("");
          }}
        >
          <ClosedIcon height={20} width={20} color={colors.OnSurface} />
        </IconButton>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: 48,
    height: 48,
    borderRadius: 8,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },

  textField: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 20,
  },
});
