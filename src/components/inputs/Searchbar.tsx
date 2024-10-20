import React, {
  useContext,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import { View, TextInput, StyleSheet, StyleProp } from "react-native";
import ThemeContext from "../../context/ThemeContext";
import SearchIcon from "../../assets/svgs/SearchIcon";
import IconButton from "../buttons/iconButtons/IconButton";
import ClosedIcon from "../../assets/svgs/ClosedIcon";

interface ISearchbarProps {
  width?: number | string;
  margin?: number;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  onFocusChange?: (isFocused: boolean) => void;
}

export interface SearchbarRef {
  blur: () => void;
}

const Searchbar = forwardRef<SearchbarRef, ISearchbarProps>(
  (
    {
      width = "100%",
      margin = 0,
      placeholder = "Search...",
      onChangeText = (text: string) => {},
      onFocusChange = (isFocused: boolean) => {},
    },
    ref
  ) => {
    const { colors } = useContext(ThemeContext);
    const [isFocused, setIsFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const inputRef = React.useRef<TextInput>(null);

    useImperativeHandle(ref, () => ({
      blur: () => {
        inputRef.current?.blur();
        setSearchQuery(""); // Reset the search query
        onChangeText("");
      },
    }));

    const handleFocusChange = (focused: boolean) => {
      setIsFocused(focused);
      onFocusChange(focused);
    };

    return (
      <View
        style={[
          styles.container,
          {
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
        ]}
      >
        <SearchIcon height={24} width={24} color={colors.OnSurface} />
        <TextInput
          ref={inputRef}
          value={searchQuery}
          onFocus={() => handleFocusChange(true)}
          onBlur={() => handleFocusChange(false)}
          placeholderTextColor={colors.OnSurfaceVariant}
          placeholder={placeholder}
          onChangeText={(text) => {
            setSearchQuery(text);
            onChangeText(text);
          }}
          style={[styles.textField, { color: colors.OnSurface }]}
        />
        {searchQuery.length > 0 && (
          <IconButton
            onPress={() => {
              setSearchQuery("");
              onChangeText("");
            }}
          >
            <ClosedIcon height={20} width={20} color={colors.OnSurface} />
          </IconButton>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    maxHeight: 48,
    minHeight: 48,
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

export default Searchbar;
