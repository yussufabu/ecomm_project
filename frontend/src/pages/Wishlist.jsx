import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Wishlist = () => {
  const {
    wishlist,
    removeFromWishlist,
    addToCart
  } = useCart();

  return (
    <div className="min-h-screen px-6 md:px-20 pt-24 pb-12 bg-gray-100">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        <p className="text-gray-600 mt-1">
          Items you saved for later ❤️
        </p>
      </div>

      {/* EMPTY STATE */}
      {wishlist.length === 0 ? (
        <div className="text-center mt-24">

          <Heart className="mx-auto w-14 h-14 text-gray-400" />

          <h2 className="text-xl font-semibold mt-4">
            Your wishlist is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Start adding products you love
          </p>

          <Link
            to="/shop"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
          >
            Start Shopping
          </Link>

        </div>
      ) : (

        /* GRID */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden"
            >

              {/* IMAGE */}
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
              </Link>

              {/* CONTENT */}
              <div className="p-4">

                <Link to={`/product/${item.id}`}>
                  <h2 className="font-semibold text-lg hover:text-blue-500">
                    {item.name}
                  </h2>
                </Link>

                <p className="text-gray-600 mt-1">
                  ${item.price}
                </p>

                {/* ACTIONS */}
                <div className="mt-4 flex flex-col gap-2">

                  {/* 🛒 MOVE TO CART (NEW FEATURE) */}
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-black text-white py-2 rounded hover:bg-gray-800 transition"
                  >
                    Move to Cart
                  </button>

                  {/* ❌ REMOVE */}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="border border-red-500 text-red-500 py-2 rounded hover:bg-red-500 hover:text-white transition"
                  >
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default Wishlist;