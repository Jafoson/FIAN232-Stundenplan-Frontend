import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";
import GroupIcon from "../../assets/svgs/GroupIcon";
import CalendarIcon from "../../assets/svgs/CalendarIcon";
import UserIcon from "../../assets/svgs/UserIcon";

export default function TabLayout() {
  const { colors } = useContext(ThemeContext);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarLabelStyle: { fontSize: 12 },

        tabBarItemStyle: { borderRadius: 8, overflow: "hidden" },

        tabBarActiveTintColor: colors.OnSecondaryContainer,
        tabBarInactiveTintColor: colors.OnSurfaceVariant,
        tabBarActiveBackgroundColor: colors.SecondaryContainer,

        tabBarStyle: {
          marginHorizontal: 16,
          backgroundColor: colors.Background,
          borderTopWidth: 0, // Fügt diese Zeile hinzu, um den Divider zu entfernen
          elevation: 0, // Für Android: Entfernt den Schatten
          shadowOpacity: 0,
        },
        sceneStyle: { backgroundColor: colors.Background },
      }}
    >
      <Tabs.Screen
        name="overview"
        options={{
          title: "Overview",
          tabBarIcon: ({ color }) => (
            <GroupIcon height={24} width={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ color }) => (
            <CalendarIcon height={24} width={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="user"
        options={{
          title: "User",
          tabBarIcon: ({ color }) => (
            <UserIcon height={24} width={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
