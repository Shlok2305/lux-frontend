import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchUserProfile } from "../api/rest";

const useFetchUserProfile = (userId) => {
  return useSuspenseQuery({
    queryKey: ["fetchUserProfile", userId],
    queryFn: async () => fetchUserProfile({ userId }),
  });
};

export { useFetchUserProfile };
