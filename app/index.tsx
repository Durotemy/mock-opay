import React, { useEffect, useState } from "react";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { NavigationIndependentTree } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import { NavigationContainer } from "@react-navigation/native";
import { SheetProvider } from "react-native-actions-sheet";
import { QueryClientProvider } from "@tanstack/react-query";

import { DrawerNavigation } from "./navigation/DrawerNavigator";
import AuthNavigator from "./navigation/AuthNavigator";

import { useUser, UserProvider } from "./context/userContext";
import { queryClient } from "./queryClient";
import { Text, View } from "react-native";
import NetworkInfo from "./utils/NetworkBanner";

const App = () => {
  const { user } = useUser();
  const [isConnected, setIsConnected] = useState(true);
  const [expoPushToken, setExpoPushToken] = useState("");
  const [channels, setChannels] = useState<Notifications.NotificationChannel[]>(
    [],
  );
  const [notification, setNotification] = useState<
    Notifications.Notification | undefined
  >(undefined);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected =
        state.isConnected === true && state.isInternetReachable !== false;
      setIsConnected(connected);
    });

    return () => unsubscribe();
  }, []);

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  useEffect(() => {
    const setupNotifications = async () => {
      // console.log("🚀 Registering for push notifications...");

      const token = await registerForPushNotificationsAsync();

      if (token) {
        // console.log("✅ Expo Push Token:", token);
        setExpoPushToken(token);
      } else {
        // console.log("❌ Failed to obtain Expo Push Token");
      }
    };

    setupNotifications();

    if (Platform.OS === "android") {
      Notifications.getNotificationChannelsAsync().then((value) => {
        // console.log("📢 Notification Channels:", value);
        setChannels(value ?? []);
      });
    }

    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        // console.log("📩 Notification Received:", notification);
        setNotification(notification);
      },
    );

    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        // console.log("👆 Notification Response:", response);
      });

    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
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

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("myNotificationChannel", {
      name: "A channel is needed for the permissions prompt to appear",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== "granted") {
    alert("Failed to get push token for push notification!");
    return;
  }
  // Learn more about projectId:
  // https://docs.expo.dev/push-notifications/push-notifications-setup/#configure-projectid
  // EAS projectId is used here.
  try {
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ??
      Constants?.easConfig?.projectId;
    if (!projectId) {
      throw new Error("Project ID not found");
    }
    token = (
      await Notifications.getExpoPushTokenAsync({
        projectId,
      })
    ).data;
    // console.log(token);
  } catch (e) {
    token = `${e}`;
  }

  return token;
}
