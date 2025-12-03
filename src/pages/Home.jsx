import useFetchProducts from "../hooks/useFetchProducts";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

function Home() {
  const[search,setSearch]=useState("");
  const[result,setResult]=useState([]);
  const { data: products, loading, error } = useFetchProducts(
    "https://fakestoreapi.com/products"
  );

   const handleSearch = () => {
    const filtered = products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    setResult(filtered);
  };


  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;
   const itemsToShow = result.length > 0 ? result : products;

  return (
    <>


      <input
          type="text"
          placeholder="Search products..."
          value={search} 
          onChange={(e) => {
            setSearch(e.target.value); 
          
          }}
          className="border p-2 rounded w-full md:w-1/3"
        />   
         <button onClick={handleSearch} className="ml-2 p-2 bg-blue-500 text-white">
        Search
      </button>

<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 p-4">

  

      {itemsToShow.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
     

      
       
       
    </div>
    </>
  );
}
export default Home;