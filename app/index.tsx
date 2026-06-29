import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { DrawerNavigation } from "./navigation/DrawerNavigator";
import AuthNavigator from "./navigation/AuthNavigator";
import { NavigationIndependentTree } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { SheetProvider } from "react-native-actions-sheet";

import { useUser, UserProvider } from "./context/userContext";
import { queryClient } from "./queryClient";

const App = () => {
  const { user } = useUser();
  console.log("user", user);
  return (
    <SheetProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationIndependentTree>
          <NavigationContainer>
            {user ? <DrawerNavigation /> : <AuthNavigator />}
          </NavigationContainer>
        </NavigationIndependentTree>
      </QueryClientProvider>
    </SheetProvider>
  );
};

const AppWithUserProvider = () => (
  <UserProvider>
    <App />
  </UserProvider>
);

export default AppWithUserProvider;
