import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { DrawerNavigation } from "./navigation/DrawerNavigator";
import AuthNavigator from "./navigation/AuthNavigator";
import { NavigationIndependentTree } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";

import { userUser, UserProvider } from "./context/userContext";
import { queryClient } from "./queryClient";

const App = () => {
  const { user } = userUser();
  console.log("user", user);
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationIndependentTree>
        <NavigationContainer>
          {user ? <DrawerNavigation /> : <AuthNavigator />}
        </NavigationContainer>
      </NavigationIndependentTree>
    </QueryClientProvider>
  );
};

const AppWithUserProvider = () => (
  <UserProvider>
    <App />
  </UserProvider>
);

export default AppWithUserProvider;
