
import { Link } from "react-router-dom";
import { useCartState } from "../context/CartStateContext";

function Navbar() {
const { cart } = useCartState();


  const totalCount =cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white p-4">
    
      <Link to="/"
        className="text-lg font-bold focus:outline-none"
        aria-label="Go to Home"
      >
        🏬 MyStore
      </Link>

      <div className="flex items-center gap-4">
        
        <Link  to="/"  className="hover:underline">
          Home
        </Link> 

        <Link to="/cart" className="relative hover:underline">
          🛒 Cart
          {totalCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs font-bold rounded-full px-2 py-0.5">
              {totalCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
