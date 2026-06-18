import React from 'react'
import { useNavigate } from "react-router-dom"
import Footer from '../components/Footer';

const Home = () => {
  const navigate = useNavigate()

  return (
    <div>

      {/* HERO */}
      <section className="h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('/hero.jpg')"}}>
        <div className="bg-black/50 w-full h-full flex items-center">
          <div className="text-white px-6 md:px-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Shop Smarter, Live Better
            </h1>
            <p className="mb-6 text-lg">
              Discover amazing products at unbeatable prices
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
            >
              Shop Now
            </button>

          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 md:px-20 py-16">
        <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Electronics", "Fashion", "Home", "Beauty"].map((cat, i) => (
            <div key={i} className="bg-gray-100 p-6 text-center rounded-lg hover:shadow-lg cursor-pointer">
              <p className="font-semibold">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="px-6 md:px-20 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold mb-8">Featured Products</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map((item) => (
            <div key={item} className="bg-white p-4 rounded-lg shadow">
              <div className="h-40 bg-gray-200 mb-4"></div>
              <h3 className="font-semibold">Product Name</h3>
              <p className="text-sm text-gray-500">$20.00</p>
              <button onClick={() => navigate("/ ")}
              className="mt-3 w-full bg-black text-white py-2 rounded">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO */}
      <section className="px-6 md:px-20 py-16 text-center bg-black text-white">
        <h2 className="text-3xl font-bold mb-4">
          Get 20% Off Your First Order
        </h2>
        <p className="mb-6">Use code: WELCOME20</p>

        <button
          onClick={() => navigate("/shop")}
          className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
        >
          Shop Now
        </button>

      </section>

      {/* WHY US */}
      <section className="px-6 md:px-20 py-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="font-semibold mb-2">Fast Delivery</h3>
            <p className="text-sm text-gray-500">
              Quick and reliable shipping
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Secure Payment</h3>
            <p className="text-sm text-gray-500">
              100% safe transactions
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Quality Products</h3>
            <p className="text-sm text-gray-500">
              Only the best items for you
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer/>

    </div>
  );
};

export default Home