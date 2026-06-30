import React from "react";
import LottieView from "lottie-react-native";

import { StyleSheet, View, Image } from "react-native";

const ActivityIndicator = ({ visible = false }) => {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <LottieView
        autoPlay
        loop
        style={{ width: 200, height: 200 }}
        // source={require("../../app/assets/animations/loader.json")}
        source={require("../../../app/assets/animations/loader.json")}
      />
    </View>
  );
};

export default ActivityIndicator;

const styles = StyleSheet.create({
  animation: {
    width: 150,
  },
  overlay: {
    position: "absolute",
    backgroundColor: "transparent",
    height: "100%",
    opacity: 0.95,
    width: "100%",
    zIndex: 20,
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
});
