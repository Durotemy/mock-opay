import { StyleSheet, Text, View } from "react-native";
import React from "react";

const NetworkBanner = () => {
  return (
    <View
      style={{
        backgroundColor: "#d32f2f",
        padding: 10,
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#fff" }}>No internet connection</Text>
    </View>
  );
};

export default NetworkBanner;
