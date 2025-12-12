import { createContext, useReducer } from "react";
import { UserInterface } from "../Interfaces";

export interface AuthContextInterface {
  user: UserInterface | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextInterface | undefined>(
  undefined
);

export interface InitialStateInterface {
  user: UserInterface | null;
  isAuthenticated: boolean;
}

type Action = { type: "login"; payload: UserInterface } | { type: "logout" };

const initialState = {
  user: null,
  isAuthenticated: false,
};

function reducer(
  state: InitialStateInterface,
  action: Action
): InitialStateInterface {
  switch (action.type) {
    case "login":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "logout":
      return initialState;

    default:
      throw new Error("unknown action");
  }
}
const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState
  );

  function login(email: string, password: string) {
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      dispatch({ type: "login", payload: FAKE_USER });
    }
  }
  function logout() {
    dispatch({ type: "logout" });
  }

  const contextValues: AuthContextInterface = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValues}>
      {children}
    </AuthContext.Provider>
  );
}
