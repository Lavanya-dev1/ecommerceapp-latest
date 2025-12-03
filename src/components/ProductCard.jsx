import { Link } from "react-router-dom";

function ProductCard({product}){
  
    return (
        <Link to={`/product/${product.id}`}>
       
         <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
       
             <img
        src={product.image} 
        alt={product.title}     
        className="w-full h-40 object-contain mb-3"
      />
            <h3 className="text-sm font-semibold">{product.title}</h3>
           
      <p className="text-gray-600 font-bold mt-2">${product.price}</p>
         </div>
         </Link>
    );
}

export default ProductCard;