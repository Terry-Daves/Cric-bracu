import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

// Convenience hook for auth context.
export default function useAuth() {
  return useContext(AuthContext);
}
