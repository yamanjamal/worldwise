import { useContext } from "react";
import { AuthContext } from "../providers/AuthContext";

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useCitiesContext was used outside of the CitiesProvider");
  }
  return context;
}
