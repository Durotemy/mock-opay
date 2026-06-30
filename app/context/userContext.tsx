import React, {
  useContext,
  createContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { UserContextType, UserProviderProps } from "./types";
import { LoginResponse, UserResponse } from "../features/Auth/types";
import {
  clearAuth,
  getUserData,
  getUserToken,
  removeUserData,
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

  const restoreSession = async () => {
    try {
      const token = await getUserToken();

      if (!token) {
        return;
      }

      const user = await getUserData();

      if (user) {
        setUser(user);
      }
    } catch (error) {
      console.error(error);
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
    clearAuth();
  };

  return (
    <UserContext.Provider value={{ user, setUser, loading, login, logout }}>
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
