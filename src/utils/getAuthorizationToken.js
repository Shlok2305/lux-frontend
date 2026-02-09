import supabase from "src/lib/supabaseClient";

const getAccessToken = async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    console.error("Error fetching session:", error);
    return null;
  }

  if (session) {
    const accessToken = session.access_token;
    return accessToken;
  }

  return null;
};

export { getAccessToken };
