import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { Heart } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const {
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useCart();

  if (!product) {
    return (
      <div className="text-center mt-20 text-xl">
        Product not found
      </div>
    );
  }

  const liked = isInWishlist(product.id);

  return (
    <div className="px-6 md:px-20 py-10">

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-lg"
        />

        {/* INFO */}
        <div>

          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="text-2xl text-gray-600 mt-2">
            ${product.price}
          </p>

          <p className="mt-4 text-gray-700">
            {product.description}
          </p>

          {/* ❤️ WISHLIST BUTTON */}
          <button
            onClick={() =>
              liked
                ? removeFromWishlist(product.id)
                : addToWishlist(product)
            }
            className="mt-4 flex items-center gap-2 text-xl"
          >
            <Heart
              size={22}
              fill={liked ? "red" : "none"}
              color={liked ? "red" : "black"}
            />

            <span>
              {liked ? "Saved to Wishlist" : "Save to Wishlist"}
            </span>
          </button>

          {/* 🛒 ADD TO CART */}
          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;