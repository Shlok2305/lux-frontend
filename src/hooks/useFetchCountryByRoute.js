import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchCountryByRoute } from "../api/rest";

const useFetchCountryByRoute = (route) => {
    return useSuspenseQuery({
        queryKey: ["fetchCountryByRoute", route],
        queryFn: async () => fetchCountryByRoute(route),
    });
};

export default useFetchCountryByRoute;
