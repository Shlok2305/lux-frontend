import { useState, useEffect } from "react";
import supabase from "../lib/supabaseClient";
import { useNavigate } from "react-router-dom";
import { AuthSession } from "../constants/authSessionEnums.js";

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loggedInSession, setLoggedInSession] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setLoggedInSession(session);
      setIsLoading(false);
      setIsLoggedIn(() => session && session.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      // console.log(_event, "session");
      let sessionDetails = {
        session: session,
        isLoggedIn: session && session.user,
      };
      // console.log(sessionDetails, "sessionDetails before");
      switch (_event) {
        case AuthSession.SIGNED_IN:
          sessionDetails.isLoggedIn = true;
          break;
        case AuthSession.SIGNED_OUT:
          sessionDetails.isLoggedIn = false;
          sessionDetails.session = null;
          break;
        // case AuthSession.INITIAL:
        //   sessionDetails.isLoggedIn = false;
        //   sessionDetails.session = null;
        //   break;
        default:
          break;
      }
      // console.log(sessionDetails, "sessionDetails after");
      setLoggedInSession(sessionDetails.session);
      setIsLoggedIn(sessionDetails.isLoggedIn);
    });

    return () => subscription.unsubscribe();
  }, []);

  const logOutUser = async (redirectLocation = "/register") => {
    try {
      await supabase.auth.signOut();
    } catch (logoutError) {
      console.error("Error logging out:", logoutError);
    } finally {
      navigate(redirectLocation); // Redirect to login page
    }
  };

  return {
    isLoggedIn,
    isLoading,
    userId: loggedInSession?.user?.id,
    userAvatar: loggedInSession?.user?.user_metadata?.avatar_url,
    userEmail: loggedInSession?.user?.email,
    logOutUser,
    authorizationToken: loggedInSession?.access_token,
  };
};
