import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { DrawerNavigation } from "./navigation/DrawerNavigator";
import AuthNavigator from "./navigation/AuthNavigator";
import { NavigationIndependentTree } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import { QueryClientProvider } from "@tanstack/react-query";
import { SheetProvider } from "react-native-actions-sheet";

import { useUser, UserProvider } from "./context/userContext";
import { queryClient } from "./queryClient";
import { Text, View } from "react-native";
import NetworkInfo from "./utils/NetworkBanner";

const App = () => {
  const { user } = useUser();
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected =
        state.isConnected === true && state.isInternetReachable !== false;
      setIsConnected(connected);
    });

    return () => unsubscribe();
  }, []);

  return (
    <SheetProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationIndependentTree>
          <NavigationContainer>
            {!isConnected && <NetworkInfo />}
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
