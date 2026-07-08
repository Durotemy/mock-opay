import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import Screen from "../../../screens/Screen";
import AppForm from "@/app/shared/components/forms/Forms";
import FormField from "@/app/shared/components/forms/FormField";
import SubmitButton from "@/app/shared/components/forms/SubmitButton";
import AppKeyboardAvoidingView from "@/app/shared/components/KeyboardAvoidScrolling";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from "@react-navigation/native";
import routes from "@/app/navigation/routes";
import { useAuth } from "@/app/hooks/useAuth";
import ActivityIndicator from "@/app/shared/components/ActivityIndicator";
import { validationSchema } from "@/app/helper/authValidationValidation";
import useLoginUser from "../hooks/useLoginUser";
import { LoginProps } from "../types";
import colors from "@/app/constants/colors";
import CustomActionSheet from "@/app/shared/components/Shared/CustomActionSheet";
import { ActionSheetRef } from "react-native-actions-sheet";

const Login = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  const { mutate, isPending } = useLoginUser();

  const sheetRef = useRef<ActionSheetRef>(null);

  const [sheetContent, setSheetContent] = useState({
    title: "",
    message: "",
  });

  const handleSubmit = (values: LoginProps) => {
    mutate(values, {
      onSuccess: () => {
        navigation.navigate(routes.authsuccess);
      },
      onError: (error: any) => {
        setSheetContent({
          title: "Login Failed",
          message:
            error?.response?.data?.message ??
            error?.message ??
            "Something went wrong.",
        });

        sheetRef.current?.show();
      },
    });
  };

  useEffect(() => {
    if (sheetContent.title || sheetContent.message) {
      sheetRef.current?.show();
    }
  }, [sheetContent]);

  const handleRegistration = () => {
    navigation.navigate(routes.register);
  };

  if (isPending) {
    return <ActivityIndicator visible={isPending} />;
  }

  return (
    <Screen>
      <AppKeyboardAvoidingView>
        <View className="flex h-full  justify-center my-auto">
          <View className="h-4/5 justify-center ">
            <Text className="text-center font-bold  flex text-[20px] text-primaryColor">
              Enter your details to login
            </Text>
            <View className="flex justify-center py-4 items-center">
              <MaterialCommunityIcons
                name="account-lock-open-outline"
                size={88}
                color={colors.primaryColor}
                className="flex py-4"
              />
            </View>

            <View className="">
              <AppForm
                initialValues={{ phone: "", password: "" }}
                onSubmit={(values: LoginProps) => handleSubmit(values)}
                validationSchema={validationSchema}
              >
                <FormField
                  name={"phone"}
                  placeholder="Enter Phone-number"
                  icon="account"
                />

                <FormField
                  name={"password"}
                  placeholder="Enter Password"
                  icon="lock"
                />

                <TouchableOpacity
                  className=" flex items-end text-right my-4"
                  onPress={handleRegistration}
                >
                  <Text className="text-primaryColor">
                    Don't have an account? create one
                  </Text>
                </TouchableOpacity>
                <View className="w-full flex mt-8">
                  <SubmitButton
                    text="Submit"
                    className="bg-green"
                    style={styles.btn}
                  />
                </View>
              </AppForm>
            </View>
          </View>
        </View>
      </AppKeyboardAvoidingView>

      <CustomActionSheet
        ref={sheetRef}
        title={sheetContent.title}
        message={sheetContent.message}
      />
    </Screen>
  );
};

export default Login;

const styles = StyleSheet.create({
  box: {
    elevation: 10,
    backgroundColor: "#FFFFFF",
    padding: 5,
  },
  container: {
    flex: 1,
  },
  btn: {
    elevation: 10,
    backgroundColor: "red",
  },
});
