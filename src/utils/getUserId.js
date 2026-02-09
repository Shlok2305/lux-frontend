import supabase from "src/lib/supabaseClient";

const getUserId = async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    console.error("Error fetching session:", error);
    return null;
  }

  if (session) {
    const userId = session.user.id;
    return userId;
  }

  return null;
};

export default getUserId;
