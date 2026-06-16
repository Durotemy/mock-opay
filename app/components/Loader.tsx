import React from "react";
import { View, Dimensions } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

const { height } = Dimensions.get("window");

export const Loader = ({ visible }: { visible: boolean }) => {
  if (!visible) return null;

  return (
    <View style={{ flex: 1, height }}>
      <SkeletonPlaceholder>
        <View
          style={{
            height,
            padding: 20,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: 220,
              height: 25,
              borderRadius: 4,
              alignSelf: "center",
            }}
          />

          <View
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              alignSelf: "center",
              marginTop: 30,
            }}
          />

          <View
            style={{
              width: "100%",
              height: 55,
              borderRadius: 10,
              marginTop: 40,
            }}
          />

          <View
            style={{
              width: "100%",
              height: 55,
              borderRadius: 10,
              marginTop: 20,
            }}
          />
        </View>
      </SkeletonPlaceholder>
    </View>
  );
};
