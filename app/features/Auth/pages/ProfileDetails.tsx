import React, { useRef, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Screen from "../../../screens/Screen";
import AppForm from "@/app/shared/components/forms/Forms";
import FormField from "@/app/shared/components/forms/FormField";
import SubmitButton from "@/app/shared/components/forms/SubmitButton";
import AppKeyboardAvoidingView from "@/app/shared/components/KeyboardAvoidScrolling";
import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from "@react-navigation/native";
import routes from "@/app/navigation/routes";
import { RouteName } from "@/app/navigation/types";
import ActivityIndicator from "@/app/shared/components/ActivityIndicator";
import { registrationValidationSchema } from "../utils";
import useCreateUser from "../hooks/useRegisterUser";
import { ProfileStep2, RegisterDTO } from "../types";
import CustomActionSheet from "@/app/shared/components/Shared/CustomActionSheet";
import { ActionSheetRef } from "react-native-actions-sheet";

const ProfileDetails = ({ route }: any) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { name, email, gender } = route.params.values;
  const { isPending, mutate } = useCreateUser();

  const sheetRef = useRef<ActionSheetRef>(null);

  const [sheetContent, setSheetContent] = useState({
    title: "",
    message: "",
  });

  const handleSubmit = (values: ProfileStep2) => {
    const data = {
      name: name,
      gender: gender,
      email: email,
      address: values?.address,
      password: values?.password,
      phone: values?.phone,
    };

    mutate(data, {
      onSuccess: (data) => {
        setSheetContent({
          title: "Registration Successful",
          message: data.message,
        });
        sheetRef.current?.show();
        setTimeout(() => {
          navigation.navigate(routes.login);
        }, 2000);
      },
      onError: (error) => {
        setSheetContent({
          title: "Registration Failed",
          message: error?.message ?? error?.message ?? "Something went wrong.",
        });
        sheetRef.current?.show();
      },
    });
  };
  return (
    <Screen>
      <ActivityIndicator visible={isPending} />
      <AppKeyboardAvoidingView>
        <View className=" flex h-full justify-center my-auto">
          <Text className="text-center my-auto  h-[1/5]  text-primaryColor font-bold  flex text-[20px]">
            Enter more of your details
          </Text>
          <View className="flex my-auto h-4/5">
            <AppForm
              initialValues={{ address: "", phone: "", password: "" }}
              onSubmit={(values: RegisterDTO) => handleSubmit(values)}
              validationSchema={registrationValidationSchema}
            >
              <FormField
                name={"phone"}
                width={"80"}
                placeholder="Enter Phonenumber"
                icon="cellphone"
              />
              <FormField
                name={"address"}
                width={"80"}
                placeholder="Enter Address"
                icon="source-commit-local"
              />

              <FormField
                name={"password"}
                width={"80"}
                placeholder="Enter Password"
                icon="lock"
              />

              <View className="w-full flex mt-4">
                <SubmitButton
                  text="Submit"
                  className="bg-green"
                  style={styles.btn}
                  // onPress={handleSubmit}
                />
              </View>
            </AppForm>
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

export default ProfileDetails;

const styles = StyleSheet.create({
  box: {
    elevation: 10,
    backgroundColor: "#FFFFFF",
    padding: 5,
  },
  btn: {
    elevation: 10,
    backgroundColor: "red",
    fontSize: 40,
  },
});
