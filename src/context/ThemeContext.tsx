import React, { createContext, useState, useEffect, ReactNode } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import lightColors, { Colors } from "../styles/light";
import darkColors from "../styles/dark";

const ThemeContext = createContext({
  colors: lightColors,
  theme: "system",
  toggleTheme: (newTheme: "dark" | "light" | "system") => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [colors, setColors] = useState<Colors>(lightColors);
  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    // Load saved theme from storage
    const getTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");
        if (savedTheme) {
          setTheme(savedTheme as "light" | "dark" | "system");
        }
      } catch (error) {
        console.log("Error loading theme:", error);
      }
    };
    getTheme();
  }, []);

  useEffect(() => {
    // set theme to system selected theme
    if (theme === "system" && colorScheme) {
      setColors(colorScheme === "dark" ? darkColors : lightColors);
    }
  }, [colorScheme]);

  const toggleTheme = (newTheme: "dark" | "light" | "system") => {
    if (newTheme === "system" && colorScheme) {
      setColors(colorScheme === "dark" ? darkColors : lightColors);
      setTheme("system");
      return;
    } else if (newTheme === "system") {
      setColors(lightColors);
      setTheme("light");
      return;
    }
    setTheme(newTheme);
    setColors(newTheme === "dark" ? darkColors : lightColors);
    // Save selected theme to storage
    AsyncStorage.setItem("theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ colors, theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
export default ThemeContext;
