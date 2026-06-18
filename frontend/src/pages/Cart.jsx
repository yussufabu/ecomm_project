import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, increase, decrease, remove } = useCart();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <p className="p-6">Your cart is empty</p>;
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center mb-4 border-b pb-2"
        >
          {/* PRODUCT INFO */}
          <div>
            <h2>{item.name}</h2>
            <p>${item.price}</p>
          </div>

          {/* QUANTITY CONTROLS */}
          <div className="flex items-center gap-3">
            <button onClick={() => decrease(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increase(item.id)}>+</button>
          </div>

          {/* REMOVE */}
          <button
            onClick={() => remove(item.id)}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      {/* TOTAL */}
      <h2 className="text-xl font-bold mt-6">
        Total: ${totalPrice}
      </h2>

      {/* 🧭 CHECKOUT BUTTON (STEP 4 ADDED HERE) */}
      <button
        onClick={() => navigate("/checkout")}
        className="mt-6 w-full bg-black text-white py-3 rounded hover:bg-gray-800"
      >
        Proceed to Checkout
      </button>

    </div>
  );
};

export default Cart;
       