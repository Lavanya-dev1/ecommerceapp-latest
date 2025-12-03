import { CartStateContext } from "./CartStateContext";
import { CartDispatchContext } from "./CartDispatchContext";
import { cartReducer, initialState } from "./CartReducer";
import { useReducer } from "react";
function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}
export default CartProvider;
