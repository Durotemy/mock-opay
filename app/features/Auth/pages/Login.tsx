import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import Screen from "../../../screens/Screen";
import AppForm from "@/app/components/forms/Forms";
import FormField from "@/app/components/forms/FormField";
import SubmitButton from "@/app/components/forms/SubmitButton";
import AppKeyboardAvoidingView from "@/app/components/KeyboardAvoidScrolling";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from "@react-navigation/native";
import routes from "@/app/navigation/routes";
import { useAuth } from "@/app/hooks/useAuth";
import ActivityIndicator from "@/app/components/ActivityIndicator";
import { validationSchema } from "@/app/helper/authValidationValidation";
import useLoginUser from "../hooks/useLoginUser";
import { LoginProps } from "../types";
// import {} from useLoginUser

const Login = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // const { login, loading } = useAuth();
  const { mutate, isPending } = useLoginUser();

  const handleSubmit = (values: LoginProps) => {
    mutate(values, {
      onSuccess: (user) => {
        console.log("user is lgoin here", user);
        navigation.navigate(routes.authsuccess);
      },
      onError: () => {
        Alert.alert("Something went wrong");
      },
    });

    // login(values);
  };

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
            <Text className="text-center font-bold  flex text-[20px] text-green">
              Enter your details to login
            </Text>
            <View className="flex justify-center py-4 items-center">
              <MaterialCommunityIcons
                name="account-lock-open-outline"
                size={88}
                color="#00B876"
                className="flex py-4"
              />
            </View>

            <View className="">
              <AppForm
                initialValues={{ phone: "", password: "" }}
                onSubmit={(values: any) => handleSubmit(values)}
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
                  <Text className="text-green">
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
