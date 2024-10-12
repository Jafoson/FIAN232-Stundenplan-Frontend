// App.tsx

import React, { useContext } from "react";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
  Theme as NavigationTheme,
} from "@react-navigation/native";
import { Button, SafeAreaView, Text, View } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import SchoolSwitchScreen from "./src/screens/SchoolSwitchScreen";
import ThemeContext, { ThemeProvider } from "./src/context/ThemeContext";

const Stack = createStackNavigator();

const AppContent: React.FC = () => {
  const { colors, theme, toggleTheme } = useContext(ThemeContext);

  // Anpassung des Navigation Themes basierend auf dem aktuellen Theme
  // const navigationTheme: NavigationTheme = {
  //   dark: colorScheme === "dark",
  //   colors: {
  //     primary: colors.Primary,
  //     background: colors.Background,
  //     card: colors.Primary,
  //     text: colors.OnSurface,
  //     border: colors.Secondary,
  //     notification: colors.Secondary,
  //   },
  // };

  return (
    <SafeAreaView>
      <View
        style={{
          backgroundColor: colors.Background,
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: colors.OnBackground,
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {theme}
        </Text>
        <Button
          title="change to dark/light"
          onPress={() => {
            if (theme === "dark") toggleTheme("light");
            else toggleTheme("dark");
          }}
        ></Button>
        <Button
          title="change to system"
          onPress={() => {
            toggleTheme("system");
          }}
        ></Button>
      </View>
    </SafeAreaView>

    // <NavigationContainer
    // // theme={navigationTheme}
    // >
    //   <Stack.Navigator
    //     initialRouteName="Login"
    //     // screenOptions={{
    //     //   headerStyle: { backgroundColor: colors.Primary },
    //     //   headerTintColor: colors.OnPrimary,
    //     // }}
    //   >
    //     <Stack.Screen name="Login" component={SchoolSwitchScreen} />
    //     {/* Weitere Screens hinzufügen */}
    //   </Stack.Navigator>
    // </NavigationContainer>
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
