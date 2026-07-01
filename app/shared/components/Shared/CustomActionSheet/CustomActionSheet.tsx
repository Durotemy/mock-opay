import React, { forwardRef, ReactNode } from "react";
import ActionSheet, { ActionSheetRef } from "react-native-actions-sheet";
import { View } from "react-native";
import AppText from "../../Text";

type Props = {
  title: string;
  message: string;
  children?: ReactNode;
};

const CustomActionSheet = forwardRef<ActionSheetRef, Props>(
  ({ title, message, children }, ref) => {
    return (
      <ActionSheet ref={ref} gestureEnabled>
        <View className="p-6">
          <AppText className="text-xl font-bold text-primaryColor">
            {title}
          </AppText>

          <AppText className="mt-3 text-black">{message}</AppText>

          {children ? <View className="mt-4">{children}</View> : null}
        </View>
      </ActionSheet>
    );
  },
);

export default CustomActionSheet;
