import { useParams } from "react-router-dom";
import useFetchProducts from "../hooks/useFetchProducts";
import { useCartDispatch } from "../context/CartDispatchContext";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useCartDispatch();

  const { data: product, loading, error } = useFetchProducts(
    `https://fakestoreapi.com/products/${id}`
  );

  return (
    <div>
       <h2 className="text-2xl font-bold mb-4">{product.title}</h2>
      
      <img src={product.image} width={200} alt={product.title} />
         <p className="text-gray-700 mb-2">{product.description}</p>

      
      <p className="text-lg font-bold text-green-600">${product.price}</p>

      <button
        onClick={() =>
          dispatch({ type: "ADD_TO_CART", payload: product })
        }
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mt-4"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetail;
