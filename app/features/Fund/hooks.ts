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
      console.log("datadata", data);
      const updatedUser = data.user;

      setUser(updatedUser);
      await storeUserData(updatedUser);
      queryClient.invalidateQueries({ queryKey: ["user"] });
      Alert.alert(data.message);
      //   setShowModal(false)
    },

    onError: (error) => {
      Alert.alert("Something went wrong");
    },
  });

  return mutation;
};

export default useFundUser;
