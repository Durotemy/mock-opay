import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoginProps, RegisterDTO } from "../types";
import { loginUser, register } from "../api/userApi";
import { useUser } from "@/app/context/userContext";

const useLoginUser = () => {
  const { login } = useUser();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: LoginProps) => loginUser(data),
    onSuccess: async (data) => {
      await login(data);

      queryClient.invalidateQueries({ queryKey: ["user"] });
    },

    onError: (error) => {
      // console.error("Failed to create user:", error);
    },
  });

  return mutation;
};

export default useLoginUser;
