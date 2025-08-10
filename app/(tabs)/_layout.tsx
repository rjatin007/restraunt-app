import { View, Text } from "react-native";
import React from "react";
import { Redirect, Slot } from "expo-router";

export default function _layout() {
  const isAuth = false; // Replace with actual auth logic
  if (!isAuth) {
    return <Redirect href="/sign-in" />; // Redirect to auth layout if not authenticated
  }
  return <Slot />;
}
