import { phoneAmountProps } from "@/app/api/types";
import api from "@/app/service";

const fundWallet = async (data: phoneAmountProps) => {
  console.log("datatatata", data);
  const response = await api.post(`/fund`, data);
  console.log("responsessss", response);
  return response.data;
};
export default fundWallet;
