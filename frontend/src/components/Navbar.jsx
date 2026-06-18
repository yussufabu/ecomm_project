import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/authSlice";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { isAuthenticated } = useSelector((state) => state.auth);

  // If you haven't created cart/wishlist slices yet, this won't crash
  const cart = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.wishlist.items);

  // total cart items
  const totalItems = cart.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0
  );

  const closeMenus = () => {
    setMobileOpen(false);
    setUserOpen(false);
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "underline underline-offset-4 font-semibold"
      : "hover:text-gray-600 transition";

  const handleLogout = () => {
    dispatch(logout());
    closeMenus();
    navigate("/login");
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b shadow-sm z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <h1
          onClick={() => {
            closeMenus();
            navigate("/");
          }}
          className="text-2xl font-bold cursor-pointer"
        >
          ShopZone
        </h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-6 font-semibold">

          <li>
            <NavLink to="/" className={linkClass} onClick={closeMenus}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/shop" className={linkClass} onClick={closeMenus}>
              Shop
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={linkClass} onClick={closeMenus}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={linkClass} onClick={closeMenus}>
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/wishlist"
              className="flex items-center gap-2"
              onClick={closeMenus}
            >
              Wishlist ❤️
              <span className="bg-gray-200 text-xs px-2 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            </NavLink>
          </li>

        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">

          {/* USER MENU */}
          <div className="relative">
            <button
              onClick={() => setUserOpen(!userOpen)}
              className="cursor-pointer"
            >
              <User className="w-5 h-5" />
            </button>

            {userOpen && (
              <div className="absolute right-0 mt-3 w-44 bg-white border rounded-lg shadow-lg overflow-hidden">

                {isAuthenticated ? (
                  <>
                    <NavLink
                      to="/profile"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Profile
                    </NavLink>

                    <NavLink
                      to="/orders"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Orders
                    </NavLink>

                    <NavLink
                      to="/checkout"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Checkout
                    </NavLink>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Login
                    </NavLink>

                    <NavLink
                      to="/signup"
                      onClick={closeMenus}
                      className="block px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      Signup
                    </NavLink>
                  </>
                )}

              </div>
            )}
          </div>

          {/* CART */}
          <div
            onClick={() => {
              closeMenus();
              navigate("/cart");
            }}
            className="relative cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white px-6 py-4">
          <ul className="flex flex-col gap-4 font-medium">

            <li>
              <NavLink to="/" className={linkClass} onClick={closeMenus}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/shop" className={linkClass} onClick={closeMenus}>
                Shop
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={linkClass} onClick={closeMenus}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={linkClass} onClick={closeMenus}>
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink to="/wishlist" className={linkClass} onClick={closeMenus}>
                Wishlist ❤️ ({wishlist.length})
              </NavLink>
            </li>

            {!isAuthenticated ? (
              <>
                <li>
                  <NavLink to="/login" className={linkClass} onClick={closeMenus}>
                    Login
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/signup" className={linkClass} onClick={closeMenus}>
                    Signup
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/profile" className={linkClass} onClick={closeMenus}>
                    Profile
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/orders" className={linkClass} onClick={closeMenus}>
                    Orders
                  </NavLink>
                </li>

                <li>
                  <button onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;