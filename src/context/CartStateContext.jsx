import { createContext, useContext } from "react";

export const CartStateContext = createContext();

export function useCartState() {
  return useContext(CartStateContext);
}
