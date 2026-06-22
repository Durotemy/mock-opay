import { ReactNode } from "react";

export type User = {
  name: string;
  email: string;
  phoneNumber: string;
  balance: string;
  phone: string;
};

export type UserContextType = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
};
export type UserProviderProps = {
  children: ReactNode;
};
