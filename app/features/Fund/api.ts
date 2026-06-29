import { phoneAmountProps } from "@/app/api/types";
import api from "@/app/service";

const fundWallet = async (data: phoneAmountProps) => {
  const response = await api.post(`/fund`, data);
  return response.data;
};
export default fundWallet;
