import api from "@/app/service";
import { LoginProps, RegisterDTO } from "../types";

export const register = async (data: RegisterDTO) => {
  const response = await api.post(`/create-user`, data);
  return response.data;
};

export const login = async (data: LoginProps) => {
  const response = await api.post("/login", data);

  return response.data;
};
