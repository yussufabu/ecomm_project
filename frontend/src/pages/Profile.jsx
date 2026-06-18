import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout, updateUser } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut } from "lucide-react";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  // LOAD DATA
  useEffect(() => {
  try {
    const savedOrders = JSON.parse(localStorage.getItem("orders"));
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist"));

    setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    setWishlist(Array.isArray(savedWishlist) ? savedWishlist : []);
  } catch (error) {
    console.log("LocalStorage error:", error);
    setOrders([]);
    setWishlist([]);
  }
}, []);
  // LOGOUT
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // SAVE PROFILE
  const handleSave = () => {
    const updated = { name, email };
    dispatch(updateUser(updated));
    setEditMode(false);
  };

  // STATUS COLORS
  const getStatusColor = (status) => {
    if (status === "Processing") return "text-yellow-500";
    if (status === "Shipped") return "text-blue-500";
    if (status === "Delivered") return "text-green-500";
    return "text-gray-500";
  };

  // INVOICE DOWNLOAD
  const downloadInvoice = (order) => {
    const content = `
INVOICE
Date: ${order.date}
Total: $${order.total}

Items:
${order.items.map(i => `${i.name} x${i.quantity}`).join("\n")}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${order.id}.txt`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 md:px-20 py-10">

      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* USER CARD */}
        <div className="bg-white p-6 rounded-xl shadow">

          <div className="flex items-center gap-3 mb-4">
            <User />
            <h2 className="font-semibold">{user?.name}</h2>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <Mail size={16} />
            <p>{user?.email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 bg-red-500 text-white w-full py-2 rounded"
          >
            <LogOut size={16} className="inline mr-2" />
            Logout
          </button>
        </div>

        {/* EDIT PROFILE */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-semibold mb-4">Edit Profile</h2>

          {editMode ? (
            <>
              <input
                className="border p-2 w-full mb-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="border p-2 w-full mb-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Edit Profile
            </button>
          )}

        </div>

        {/* WISHLIST */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Wishlist</h2>

          {wishlist.length === 0 ? (
            <p className="text-gray-500">No items</p>
          ) : (
            wishlist.map((item) => (
              <div key={item.id} className="border-b py-2">
                {item.name} - ${item.price}
              </div>
            ))
          )}
        </div>

      </div>

      {/* ORDERS + TRACKING */}
      <div className="bg-white p-6 rounded-xl shadow mt-6">

        <h2 className="font-semibold mb-4">Order Tracking</h2>

        {orders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="border-b py-4">

              <p>{order.date}</p>
              <p>Total: ${order.total}</p>

              <p className={getStatusColor(order.status)}>
                Status: {order.status}
              </p>

              <button
                onClick={() => downloadInvoice(order)}
                className="text-blue-500 text-sm mt-2"
              >
                Download Invoice
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Profile;
