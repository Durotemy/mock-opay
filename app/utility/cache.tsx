import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginResponse, UserResponse } from "../features/Auth/types";
import * as SecureStore from "expo-secure-store";

const STORAGE_KEYS = {
  USER: "userData",
  TOKEN: "accessToken",
  BIOMETRICS_ENABLED: "biometricsEnabled",
} as const;

const storeUserData = async (userData: UserResponse) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
  } catch (error) {
    console.error("Error storing user data:", error);
    throw error;
  }
};

const setBiometricsEnabled = async (enabled: boolean) => {
  await AsyncStorage.setItem(
    STORAGE_KEYS.BIOMETRICS_ENABLED,
    JSON.stringify(enabled),
  );
};

const getBiometricsEnabled = async () => {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.BIOMETRICS_ENABLED);

  return value ? JSON.parse(value) : false;
};

const storeUserToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync(STORAGE_KEYS.TOKEN, token);
  } catch (error) {
    throw error;
  }
};

const getUserToken = async () => {
  try {
    const res = await SecureStore.getItemAsync(STORAGE_KEYS.TOKEN);
    return res;
  } catch (error) {
    throw error;
  }
};

const getUserData = async (): Promise<UserResponse | null> => {
  try {
    const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};

const removeUserData = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
  } catch (error) {
    console.error("Error removing user data:", error);
    throw error;
  }
};

const clearAuth = async (): Promise<void> => {
  await Promise.all([
    AsyncStorage.removeItem(STORAGE_KEYS.USER),
    SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN),
  ]);
};

export {
  storeUserData,
  getUserData,
  setBiometricsEnabled,
  getBiometricsEnabled,
  storeUserToken,
  removeUserData,
  getUserToken,
  clearAuth,
};
