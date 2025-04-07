import React, { useEffect } from "react";
import SchoolSwitchScreen from "../screens/SchoolSwitchScreen";
import { useAuth } from "../context/AuthContext";
import { router } from "expo-router";

export default function main() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/homework");
    }
  }, [isAuthenticated]);

  return <SchoolSwitchScreen />;
}
