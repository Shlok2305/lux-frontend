import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js"; // Assuming you have a custom hook to get auth status
import Loader from "../components/custom/Loader";
import UserContext from "../context/UserContext.js";
import supabase from "../lib/supabaseClient.js";
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, isLoading, userId, logOutUser } = useAuth();
  if (isLoading) {
    return <Loader />;
  }

  const logOutUserIfNotLoggedIn = async () => {
    if (!isLoggedIn) {
      logOutUser();
    }
  };

  logOutUserIfNotLoggedIn();

  return <UserContext.Provider value={userId}>{children}</UserContext.Provider>;
};

export default ProtectedRoute;
