import api from "../service";
import { phoneAmountProps, transactionProps } from "./types";

const transaction = async (data: transactionProps) => {
  const response = await api.post(`/transaction`, data);
  return response;
};

const fundWallet = async (data: phoneAmountProps) => {
  const response = await api.post(`/fund,`, data);
  console.log("response", response);
  return response;
};

const getAlluser = async () => {
  const response = await api.get(`/alluser`);
  return response;
};

const userTransaction = async () => {
  const response = await api.get(`/user-transaction`);
  return response;
};

const refreshHistory = async (phone: string) => {
  const response = await api.post("/refresh", phone);
  return response;
};

export { transaction, fundWallet, getAlluser, userTransaction, refreshHistory };
