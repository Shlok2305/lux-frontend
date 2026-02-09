import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchPackageByRoute } from "../api/rest";

const useFetchPackageByRoute = (route) => {
  return useSuspenseQuery({
    queryKey: ["fetchPackageByRoute", route],
    queryFn: async () => fetchPackageByRoute(route),
  });
};

export default useFetchPackageByRoute;
