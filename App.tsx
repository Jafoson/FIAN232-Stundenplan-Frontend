// App.tsx

import React, { useContext } from "react";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
  Theme as NavigationTheme,
} from "@react-navigation/native";
import {
  Button,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import SchoolSwitchScreen from "./src/screens/SchoolSwitchScreen";
import ThemeContext, { ThemeProvider } from "./src/context/ThemeContext";
import Searchbar from "./src/components/inputs/Searchbar";

const Stack = createStackNavigator();

const AppContent: React.FC = () => {
  const { colors, theme } = useContext(ThemeContext);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        backgroundColor: colors.Background,
      }}
    >
      <StatusBar
        barStyle={
          Platform.OS === "android"
            ? theme === "dark"
              ? "light-content"
              : "dark-content"
            : "default"
        }
        backgroundColor={colors.SurfaceContainerHighest}
      />
      <SchoolSwitchScreen />
    </SafeAreaView>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
