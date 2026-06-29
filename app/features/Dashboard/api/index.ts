import api from "@/app/service";
import { refreshProp } from "../types";

export const refreshHistory = async (phone: refreshProp) => {
  const response = await api.post("/refresh", phone);

  return response.data;
};
