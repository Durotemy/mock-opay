import { ReactNode } from "react";
import { UserResponse } from "../features/Auth/types";

export type UserContextType = {
  user: UserResponse | null;
  setUser: React.Dispatch<React.SetStateAction<UserResponse | null>>;
};
export type UserProviderProps = {
  children: ReactNode;
};
