import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";

const ProductDetails = () => {
  const productId = useParams().id;

  const [product, setProduct] = useState({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProductDetails = async (productId) => {
    try {
      const res = await api.get(`/products/${productId}`);
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails(productId);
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
      ) : (
        // <div>{product.title}</div>

<div className="w-full min-h-screen bg-white p-5">

  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

    {/* Left Section - Image */}
    <div className="md:col-span-4 flex justify-center items-start">
      <img
        src={product.image}
        alt={product.title}
        className="w-full max-w-md h-[400px] object-contain"
      />
    </div>

    {/* Middle Section - Details */}
    <div className="md:col-span-5 flex flex-col gap-4">

      <h1 className="text-2xl font-semibold">
        {product.title}
      </h1>

      <p className="text-blue-600">
        Brand: {product.category}
      </p>

      <hr />

      <h2 className="text-3xl font-bold">
       ₹ {product.price * 100}
      </h2>

      <p className="text-gray-600 leading-7">
        {product.description}
      </p>

      <p>
        Category: {product.category}
      </p>

      <hr />

      <h2 className="font-bold text-lg">
        Product Details
      </h2>

      <p>Product ID: {product.id}</p>

    </div>

    {/* Right Section - Buying Options */}
    <div className="md:col-span-3">

      <div className="border rounded-lg p-5 flex flex-col gap-4">

        <h2 className="text-2xl font-bold">
         ₹ {product.price * 100}
        </h2>

        <p className="text-green-600 font-semibold">
          In Stock
        </p>

        <p className="text-sm text-gray-600">
          Free Delivery Available
        </p>

        <button className="bg-yellow-400 hover:bg-yellow-500 rounded-full py-2">
          Add to Cart
        </button>

        <button className="bg-orange-400 hover:bg-orange-500 rounded-full py-2">
          Buy Now
        </button>

      </div>

    </div>

  </div>

</div>

      )}
    </>
  );
};

export default ProductDetails;