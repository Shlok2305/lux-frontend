// create a subapbase client and export it out

import { createClient } from "@supabase/supabase-js";

/**
 * Do not remove the cookieStorage here, for future reference when removing supabase auth/implementation of cookies in supabase
 */

// const cookieStorage = {
//   getItem: (key) => {
//     const value = document.cookie
//       .split("; ")
//       .find((row) => row.startsWith(key + "="));
//     return value ? value.split("=")[1] : null;
//   },
//   setItem: (key, value) => {
//     document.cookie = `${key}=${value}; path=/; max-age=3600; SameSite=Lax;`;
//   },
//   removeItem: (key) => {
//     document.cookie = `${key}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;`;
//   },
// };

const supabase = createClient(
  import.meta.env.VITE_SUPABSE_URL,
  import.meta.env.VITE_SUPABSE_ANON_KEY,
);

export default supabase;
