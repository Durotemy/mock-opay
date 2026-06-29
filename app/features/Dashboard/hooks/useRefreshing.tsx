import { useMutation, useQueryClient } from "@tanstack/react-query";
import { refreshHistory } from "../api";

const useRefreshing = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: refreshHistory,

    onSuccess: (data) => {
      console.log("Refresh successful:", data);

      queryClient.invalidateQueries({
        queryKey: ["user"],
      });

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });

  const onRefresh = async (phone: string) => {
    await mutation.mutateAsync({ phone });
  };

  return {
    onRefresh,
    refreshing: mutation.isPending,
  };
};

export default useRefreshing;
