import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { Heart, Search, Star } from "lucide-react";

const Shop = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const {
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useCart();

  // FILTER (category + search)
  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // ⭐ SIMPLE STAR RATING (inline, no extra file)
  const renderStars = (rating = 0) => {
    return (
      <div className="flex items-center gap-1 mt-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            fill={rating >= star ? "#f97316" : "none"}
            color="#f97316"
          />
        ))}
        <span className="text-xs text-gray-500 ml-1">
          ({rating})
        </span>
      </div>
    );
  };

  return (
    <div className="px-6 md:px-20 pt-24 pb-10 bg-gray-100 min-h-screen">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">Shop</h1>

      {/* SEARCH */}
      <div className="mb-6 flex w-full md:w-1/2">
        <input
          type="text"
          placeholder="Search for products..."
          className="w-full p-3 border border-r-0 rounded-l-lg focus:outline-non"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
    className="bg-black px-4 flex items-center justify-center rounded-r-lg hover:bg-orange-600"
  >
    <Search size={18} color="white" />
    </button>


      </div>

      <div className="grid md:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <div className="bg-white p-4 rounded-lg shadow h-fit">
          <h2 className="font-semibold mb-4">Category</h2>

          {["All", "Electronics", "Fashion"].map((cat) => (
            <p
              key={cat}
              onClick={() => setCategory(cat)}
              className={`cursor-pointer mb-2 ${
                category === cat ? "text-black font-semibold" : ""
              }`}
            >
              {cat}
            </p>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="md:col-span-3">

          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

              {filteredProducts.map((item) => {
                const liked = isInWishlist(item.id);

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 relative"
                  >

                    {/* ❤️ WISHLIST */}
                    <button
                      onClick={() =>
                        liked
                          ? removeFromWishlist(item.id)
                          : addToWishlist(item)
                      }
                      className="absolute top-3 right-3"
                    >
                      <Heart
                        size={20}
                        fill={liked ? "red" : "none"}
                        color={liked ? "red" : "black"}
                      />
                    </button>

                    <Link to={`/product/${item.id}`}>

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-40 object-cover mb-3 rounded"
                      />

                      <h2 className="text-sm font-semibold truncate">
                        {item.name}
                      </h2>

                      <p className="text-orange-600 font-bold">
                        ${item.price}
                      </p>

                      {/* ⭐ RATING */}
                      {renderStars(item.rating)}

                    </Link>

                    {/* 🛒 ADD TO CART */}
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-orange-600"
                    >
                      Add to Cart
                    </button>

                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Shop;