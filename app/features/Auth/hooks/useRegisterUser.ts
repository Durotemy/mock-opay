import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RegisterDTO } from "../types";
import { register } from "../api/userApi";

const useCreateUser = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: RegisterDTO) => register(data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },

    onError: (error) => {
      // console.error("Failed to create user:", error);
    },
  });

  return mutation;
};

export default useCreateUser;
