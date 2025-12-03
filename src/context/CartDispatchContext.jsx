import { createContext, useContext } from "react";

export const CartDispatchContext = createContext();

export function useCartDispatch() {
  return useContext(CartDispatchContext);
}
