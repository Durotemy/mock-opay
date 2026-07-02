import { ReactNode } from "react";
import { LoginResponse, UserResponse } from "../features/Auth/types";

export type UserContextType = {
  user: UserResponse | null;
  setUser: React.Dispatch<React.SetStateAction<UserResponse | null>>;
  loading: boolean;
  // login: () => void;
  logout: () => void;
  login: (data: LoginResponse) => Promise<void>;
  authenticateWithBiometrics: () => any;
};
export type UserProviderProps = {
  children: ReactNode;
};
