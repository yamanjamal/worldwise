import {
  CitiesContext,
  CitiesContextInterface,
} from "../providers/CitiesContext";
import { useContext } from "react";

export function useCitiesContext(): CitiesContextInterface {
  const context = useContext(CitiesContext);
  if (context === undefined) {
    throw new Error("useCitiesContext was used outside of the CitiesProvider");
  }
  return context;
}
