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
import Searchbar from "./src/components/inputs/Searchbar";

const Stack = createStackNavigator();

const AppContent: React.FC = () => {
  const { colors } = useContext(ThemeContext);
  return (
    <View style={{ flex: 1, backgroundColor: colors.Background }}>
      <SchoolSwitchScreen />
    </View>

    // <NavigationContainer>
    //   <Stack.Navigator
    //     initialRouteName="Login"
    //     screenOptions={{
    //       headerStyle: { backgroundColor: colors.Background },
    //       headerTintColor: colors.OnBackground,
    //     }}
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
