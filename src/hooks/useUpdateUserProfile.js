import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserProfile } from "../api/rest";

const useUpdateUserProfile = ({ userId, payload }) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => updateUserProfile({ userId, payload }),
    onSuccess: async (data, variables, context) => {
      // Invalidate and refetch
      await queryClient.invalidateQueries(
        {
          queryKey: ["fetchUserProfile", userId],
          exact,
          refetchType: "active",
        },
        { throwOnError, cancelRefetch },
      );
    },
  });

  return mutation;
};

export default useUpdateUserProfile;
