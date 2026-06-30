import React from "react";
import { StyleSheet, Text, View } from "react-native";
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
import {
  initialValues,
  registerValidationSchema,
} from "@/app/helper/authValidationValidation";
import Screen from "@/app/screens/Screen";
import { User } from "../types";

const Register = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  const handleSubmit = (values: User) => {
    navigation.navigate(routes.details, { values });
  };
  return (
    <Screen>
      <AppKeyboardAvoidingView>
        <View className="flex h-full justify-center">
          <Text className="  my-4 py-4  text-primaryColor text-center font-bold  flex text-[20px]">
            Enter your details to register
          </Text>

          <AppForm
            initialValues={initialValues}
            onSubmit={(values: User) => handleSubmit(values)}
            validationSchema={registerValidationSchema}
          >
            <FormField
              name={"name"}
              width={"80"}
              placeholder="Enter Name"
              icon="account"
            />
            <FormField
              name={"nickName"}
              width={"80"}
              placeholder="Enter Nick-name (optioner)"
              icon="account"
            />
            <FormField
              name={"email"}
              width={"80"}
              placeholder="Enter Email"
              icon="email"
            />

            <FormField
              name={"gender"}
              placeholder="Enter Gender"
              icon="account"
            />

            <View className="w-full flex mt-4">
              <SubmitButton
                text="Next"
                className="bg-green"
                style={styles.btn}
              />
            </View>
          </AppForm>
        </View>
      </AppKeyboardAvoidingView>
    </Screen>
  );
};

export default Register;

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
