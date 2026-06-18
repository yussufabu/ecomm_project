import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    method: "Shipping",
  });

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // PLACE ORDER
  const handleOrder = () => {
    // CHECK EMPTY CART
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    // CHECK REQUIRED FIELDS
    if (
      !form.name ||
      !form.email ||
      !form.phone
    ) {
      alert("Please fill all required fields");
      return;
    }

    // REQUIRE ADDRESS FOR SHIPPING
    if (
      form.method === "Shipping" &&
      !form.address
    ) {
      alert("Please enter delivery address");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // CREATE ORDER
      const newOrder = {
        id: Date.now(),

        items: cart,

        total: totalPrice,

        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
        },

        deliveryMethod: form.method,

        address:
          form.method === "Shipping"
            ? form.address
            : "Pickup Order",

        status: "Processing",

        date: new Date().toLocaleDateString(),

        createdAt: new Date().toLocaleString(),
      };

      // GET EXISTING ORDERS
      const existingOrders =
        JSON.parse(localStorage.getItem("orders")) || [];

      // SAVE NEW ORDER
      localStorage.setItem(
        "orders",
        JSON.stringify([...existingOrders, newOrder])
      );

      // CLEAR CART
      setCart([]);

      localStorage.setItem(
        "cart",
        JSON.stringify([])
      );

      setLoading(false);

      alert("Order placed successfully!");

      // GO TO ORDERS PAGE
      navigate("/orders");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* LEFT SIDE */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h1 className="text-2xl font-bold mb-5">
            Checkout
          </h1>

          <div className="space-y-4">

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-none"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-none"
            />

            {/* PHONE */}
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-none"
            />

            {/* DELIVERY METHOD */}
            <select
              name="method"
              value={form.method}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-none"
            >
              <option value="Shipping">
                Shipping
              </option>

              <option value="Pickup">
                Pickup
              </option>
            </select>

            {/* ADDRESS */}
            {form.method === "Shipping" && (
              <input
                type="text"
                name="address"
                placeholder="Delivery Address"
                value={form.address}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg outline-none"
              />
            )}

          </div>

          {/* BUTTON */}
          <button
            onClick={handleOrder}
            disabled={loading}
            className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {loading
              ? "Processing..."
              : "Place Order"}
          </button>

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold mb-5">
            Order Summary
          </h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between border-b pb-2 text-sm"
                  >

                    <div>
                      <p className="font-medium">
                        {item.name}
                      </p>

                      <p className="text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      $
                      {(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </p>

                  </div>
                ))}

              </div>

              {/* TOTAL */}
              <div className="flex justify-between items-center mt-6 text-lg font-bold">

                <span>Total</span>

                <span>
                  ${totalPrice.toFixed(2)}
                </span>

              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};

export default Checkout;