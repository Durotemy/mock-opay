import React, { forwardRef } from "react";
import ActionSheet, { ActionSheetRef } from "react-native-actions-sheet";
import { View } from "react-native";
import AppText from "../../Text";

type Props = {
  title: string;
  message: string;
};

const CustomActionSheet = forwardRef<ActionSheetRef, Props>(
  ({ title, message }, ref) => {
    return (
      <ActionSheet ref={ref} gestureEnabled>
        <View className="p-6">
          <AppText className="text-xl font-bold">{title}</AppText>

          <AppText className="mt-3">{message}</AppText>
        </View>
      </ActionSheet>
    );
  },
);

export default CustomActionSheet;
