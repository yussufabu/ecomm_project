import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slice/authSlice";
import cartReducer from "../redux/slice/cartSlice";
import wishlistReducer from "../redux/slice/wishlistSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});