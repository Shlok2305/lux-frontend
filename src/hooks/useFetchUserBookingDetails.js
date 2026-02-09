import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUserBookingDetails } from "../api/rest";

const useFetchUserBookingDetails = (userId) => {
  return useQuery({
    queryKey: ["fetchUserBookingDetails", userId],
    queryFn: async () => fetchUserBookingDetails({ userId }),
  });
};

export default useFetchUserBookingDetails;
