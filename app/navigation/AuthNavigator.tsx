import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import routes from "./routes";
import Login from "../features/Auth/pages/Login";
import Register from "../screens/auth/Register";
import AllHome from "../features/Dashboard/page/dashboard";
import ProfileDetails from "../features/Auth/pages/ProfileDetails";
import SuccessPage from "../screens/auth/SuccessPage";

const AuthNavigator = () => {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name={routes.login}
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={routes.register}
        component={Register}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={routes.authsuccess}
        component={SuccessPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={routes.details}
        component={ProfileDetails}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
export default AuthNavigator;
