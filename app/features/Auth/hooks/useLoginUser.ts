import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoginProps, RegisterDTO } from "../types";
import { login, register } from "../api/userApi";
import { useUser } from "@/app/context/userContext";
import { storeUserData } from "@/app/utility/cache";

const useLoginUser = () => {
  const { setUser } = useUser();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: LoginProps) => login(data),
    onSuccess: (data) => {
      console.log("datadata123", data);
      setUser(data.user);
      storeUserData(data.user);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },

    onError: (error) => {
      // console.error("Failed to create user:", error);
    },
  });

  return mutation;
};

export default useLoginUser;
