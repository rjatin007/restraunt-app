import { Text, Button } from "react-native";
import React from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const signIn = () => {
  return (
    <SafeAreaView>
      <Text>sign-in</Text>
      <Button title="Sign Up" onPress={() => router.push("/sign-up")} />
    </SafeAreaView>
  );
};

export default signIn;
