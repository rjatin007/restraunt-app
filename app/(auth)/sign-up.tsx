import { Text, Button } from "react-native";
import React from "react";

import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const signUp = () => {
  return (
    <SafeAreaView>
      <Text>sign-up</Text>
      <Button title="Sign In" onPress={() => router.push("/sign-in")} />
    </SafeAreaView>
  );
};

export default signUp;
