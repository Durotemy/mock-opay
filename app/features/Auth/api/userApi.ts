import api from "@/app/service";
import {
  LoginProps,
  LoginResponse,
  RegisterDTO,
  RegisterResponse,
} from "../types";

export const register = async (
  data: RegisterDTO,
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(`/create-user`, data);
  return response.data;
};

export const loginUser = async (data: LoginProps): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", data);
  return response.data;
};
