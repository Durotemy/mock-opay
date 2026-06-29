import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/app/context/userContext";
import { storeUserData } from "@/app/utility/cache";
import fundWallet from "./api";
import { fundAccountProps } from "./types";
import { Alert } from "react-native";

const useFundUser = () => {
  const { setUser } = useUser();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: fundAccountProps) => fundWallet(data),
    onSuccess: async (data, setShowModal) => {
      const updatedUser = data.user;

      setUser(updatedUser);
      await storeUserData(updatedUser);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },

    onError: (error) => {},
  });

  return mutation;
};

export default useFundUser;
