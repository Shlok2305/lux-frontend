import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchEventByRoute } from "../api/rest";

const useFetchEventByRoute = (route) => {
    return useSuspenseQuery({
        queryKey: ["fetchEventByRoute", route],
        queryFn: async () => fetchEventByRoute(route),
    });
};

export default useFetchEventByRoute;
