import { useState } from "react";
import { refreshHistory } from "../api/api";

type RefreshDetails = {
  data: any;
};

export const usehandleRefresh = () => {
  const [refreshDetails, setRefreshDetails] = useState<RefreshDetails | null>(
    null,
  );
  const [loader, setLoader] = useState(false);

  const refresh = async (phone: string) => {
    setLoader(true);

    try {
      const response = await refreshHistory(phone);
      setRefreshDetails(response);
      return response;
    } finally {
      setLoader(false);
    }
  };

  return {
    loader,
    refresh,
    refreshDetails,
  };
};
