/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  createContext,
  useCallback,
  useEffect,
  useReducer,
} from "react";
import { CityInterface } from "../Interfaces";

export interface CitiesContextInterface {
  cities: CityInterface[];
  isLoading: boolean;
  currentCity: CityInterface | undefined;
  getCity: (id: string) => Promise<void>;
  createCity: (newCity: any) => Promise<void>;
  deleteCity: (id: string) => Promise<void>;
}

const BASE_URL = "http://localhost:8000";

export const CitiesContext = createContext<CitiesContextInterface | undefined>(
  undefined
);

interface InitialStateInterface {
  cities: CityInterface[];
  isLoading: boolean;
  currentCity: CityInterface | undefined;
  error: string;
}

const initialState: InitialStateInterface = {
  cities: [],
  isLoading: false,
  currentCity: undefined,
  error: "",
};

type Action =
  | { type: "loading" }
  | { type: "cities/loaded"; payload: CityInterface[] }
  | { type: "city/loaded"; payload: CityInterface }
  | { type: "city/created"; payload: CityInterface }
  | { type: "city/deleted"; payload: string }
  | { type: "rejected"; payload: string };

function reducer(
  state: InitialStateInterface,
  action: Action
): InitialStateInterface {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true, error: "" };

    case "cities/loaded":
      return {
        ...state,
        isLoading: false,
        cities: action.payload,
        error: "",
      };

    case "city/loaded":
      return {
        ...state,
        isLoading: false,
        currentCity: action.payload,
        error: "",
      };

    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
        error: "",
      };

    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter(
          (city) => city.id.toString() !== action.payload
        ),
        currentCity: undefined,
        error: "",
      };

    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      throw new Error("Unknown action type");
  }
}

export function CitiesProvider({ children }: { children: React.ReactNode }) {
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(() => {
    async function getCities() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch(`${BASE_URL}/cities`);
        const data = (await res.json()) as CityInterface[];
        dispatch({ type: "cities/loaded", payload: data });
      } catch (error) {
        dispatch({
          type: "rejected",
          payload: "There was an error loading cities...",
        });
      }
    }
    void getCities();
  }, []);

  const getCity = useCallback(
    async function getCity(id: string) {
      if (Number(id) === currentCity?.id) return;

      try {
        dispatch({ type: "loading" });
        const res = await fetch(`${BASE_URL}/cities/${id}`);
        const data = (await res.json()) as CityInterface;
        dispatch({ type: "city/loaded", payload: data });
      } catch (error) {
        dispatch({
          type: "rejected",
          payload: "There was an error loading the city...",
        });
      }
    },
    [currentCity?.id]
  );

  async function createCity(newCity: any) {
    try {
      dispatch({ type: "loading" });
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: { "Content-Type": "application/json" },
      });
      const data = (await res.json()) as CityInterface;
      dispatch({ type: "city/created", payload: data });
    } catch (error) {
      dispatch({
        type: "rejected",
        payload: "There was an error creating the city...",
      });
    }
  }

  async function deleteCity(id: string) {
    try {
      dispatch({ type: "loading" });
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/deleted", payload: id });
    } catch (error) {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the city...",
      });
    }
  }

  const contextValues: CitiesContextInterface = {
    cities,
    isLoading,
    currentCity,
    getCity,
    createCity,
    deleteCity,
  };

  return (
    <CitiesContext.Provider value={contextValues}>
      {children}
    </CitiesContext.Provider>
  );
}
