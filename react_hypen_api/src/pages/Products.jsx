import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
         <div className="w-full min-h-screen grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5">

    {products.map((item, idx) => (
      <div
        key={idx}
        className="border rounded-lg shadow-md p-4 hover:shadow-xl transition duration-300 bg-white"
      >

        {/* Product Image */}
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-contain mb-3"
        />

        {/* Product Title */}
        <h2 className="text-lg font-semibold line-clamp-2">
          {item.title}
        </h2>

        {/* Rating */}
        <p className="text-yellow-500 mt-2">
          ⭐ {item.rating?.rate || "N/A"}
        </p>

        {/* Price */}
        <p className="text-xl font-bold text-green-700 mt-2">
          ${item.price}
        </p>

        {/* Button */}
        <button className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-full py-2 mt-4 font-semibold">
          Add to Cart
        </button>

      </div>
    ))}
    
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;