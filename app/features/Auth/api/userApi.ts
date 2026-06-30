import api from "@/app/service";
import { LoginProps, LoginResponse, RegisterDTO } from "../types";

export const register = async (data: RegisterDTO) => {
  const response = await api.post(`/create-user`, data);

  return response.data;
};

export const login = async (data: LoginProps): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", data);
  console.log("response.dataresponse.data", response.data);
  return response.data;
};
