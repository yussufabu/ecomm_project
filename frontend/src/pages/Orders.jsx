import React, { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  // ✅ Load orders from localStorage
  useEffect(() => {
  const storedOrders =
    JSON.parse(localStorage.getItem("orders")) || [];

  // ✅ Create a new reversed copy (no mutation)
  setOrders([...storedOrders].reverse());
}, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl font-bold mb-6">
          My Orders
        </h1>

        {/* EMPTY STATE */}
        {orders.length === 0 ? (
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-gray-500">
              You have no orders yet.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-5 rounded-xl shadow"
              >
                {/* HEADER */}
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="font-semibold">
                      Order ID: {order.id}
                    </p>
                    <p className="text-sm text-gray-500">
                      {order.createdAt}
                    </p>
                  </div>

                  <span
                  className={`px-3 py-1 rounded text-sm ${
                  order.status === "Processing"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
                  }`}
                  >
                  {order.status}
                  </span>
                </div>

                {/* ITEMS */}
                <div className="border-t pt-3 space-y-2">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-sm"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* FOOTER */}
                <div className="border-t mt-3 pt-3 flex justify-between text-sm">
                  <span>
                    {order.deliveryMethod}
                  </span>

                  <span className="font-bold">
                    Total: ${order.total}
                  </span>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Orders;