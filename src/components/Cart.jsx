import { useCartState, useCartDispatch } from "../context/CartContext";

function Cart() {
  const { cart } = useCartState();
  const dispatch = useCartDispatch();
  if (cart.length === 0) {
    return <p className="p-6 text-gray-500">Your cart is empty.</p>;
  }
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="border rounded p-4 mb-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold">{item.title}</h3>
            <p>Price: ${item.price}</p>

            {/* Quantity controls */}
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() =>
                  dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                }
                className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
              >
                –
              </button>

              <span className="font-semibold">{item.quantity}</span>

              <button
                onClick={() =>
                  dispatch({ type: "ADD_TO_CART", payload: item })
                }
                className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
              >
                +
              </button>
            </div>
          </div>

          <div className="text-right">
            <p className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
              }
              className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

    
      <div className="border-t pt-4 mt-4 text-right">
        <h3 className="text-xl font-bold">Total: ${totalAmount.toFixed(2)}</h3>

        <button
          onClick={() => dispatch({ type: "CLEAR_CART" })}
          className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}

export default Cart;
