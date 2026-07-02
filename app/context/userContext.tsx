import React, { useContext, createContext, useState, useEffect } from "react";
import * as LocalAuthentication from "expo-local-authentication";

import { UserContextType, UserProviderProps } from "./types";
import { LoginResponse, UserResponse } from "../features/Auth/types";
import {
  clearAuth,
  getBiometricsEnabled,
  getUserData,
  getUserToken,
  removeUserData,
  setBiometricsEnabled,
  storeUserData,
  storeUserToken,
} from "../utility/cache";

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  const authenticateWithBiometrics = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware)
      return { success: false, error: "Hardware not supported" };

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) return { success: false, error: "No biometrics enrolled" };

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Authenticate to continue",
      fallbackLabel: "Use Passcode",
      disableDeviceFallback: false,
    });

    setBiometricsEnabled(result.success);

    return result;
  };

  const restoreSession = async () => {
    try {
      const token = await getUserToken();

      if (!token) {
        return;
      }
      const biometricsEnabled = await getBiometricsEnabled();

      if (biometricsEnabled) {
        const authenticated = await authenticateWithBiometrics();

        if (!authenticated.success) {
          await logout();
          return;
        }
      }
      // const authenticated = await authenticateWithBiometrics();

      const user = await getUserData();

      if (user) {
        setUser(user);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: LoginResponse) => {
    await Promise.all([storeUserToken(data.token), storeUserData(data.user)]);

    setUser(data.user);
  };

  const logout = async () => {
    setUser(null);
    removeUserData();
    await clearAuth();
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
        authenticateWithBiometrics,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }

  return context;
};
