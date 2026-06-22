import { fundWallet } from "@/app/api/api";
import { phoneAmountProps } from "@/app/api/types";
import { useState } from "react";

type FundResponse = any;

export const useFundWallet = () => {
  const [res, setRes] = useState<FundResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchWallet = async (value: phoneAmountProps) => {
    try {
      setLoading(true);
      const response = await fundWallet(value);
      setRes(response);

      return response;
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };
  return {
    fetchWallet,
    loading,
    res,
  };
};
