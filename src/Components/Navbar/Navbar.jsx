import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { FiMenu, FiX } from "react-icons/fi";
import ShopContext from "../../Context/ShopContext";
const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [isOpen, setIsOpen] = useState(false);

const {
  getTotalCartItems,
  searchQuery,
  setSearchQuery,
  clearSearch,
} = useContext(ShopContext);

const totalCartItems = getTotalCartItems();

  return (
    <nav className="relative sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-4 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <Link to="/" onClick={clearSearch}>
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              alt="logo"
              className="w-12"
            />
            <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              SHOPPER
            </h1>
          </div>
</Link>
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10 text-lg font-medium">
            <li
              className="relative cursor-pointer group"
              onClick={() => setMenu("shop")}
            >
              <Link to="/">Shop</Link>
              <span
                className={`absolute left-0 -bottom-2 h-[3px] bg-red-500 rounded-full transition-all duration-300 ${
                  menu === "shop" ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </li>

            <li
              className="relative cursor-pointer group"
              onClick={() => setMenu("men")}
            >
              <Link to="/men">Men</Link>
              <span
                className={`absolute left-0 -bottom-2 h-[3px] bg-red-500 rounded-full transition-all duration-300 ${
                  menu === "men" ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </li>

            <li
              className="relative cursor-pointer group"
              onClick={() => setMenu("women")}
            >
              <Link to="/women">Women</Link>
              <span
                className={`absolute left-0 -bottom-2 h-[3px] bg-red-500 rounded-full transition-all duration-300 ${
                  menu === "women" ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </li>

            <li
              className="relative cursor-pointer group"
              onClick={() => setMenu("kids")}
            >
              <Link to="/kids">Kids</Link>
              <span
                className={`absolute left-0 -bottom-2 h-[3px] bg-red-500 rounded-full transition-all duration-300 ${
                  menu === "kids" ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-3xl transition-transform duration-300"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* Desktop Right Section */}
          <div className="hidden lg:flex items-center">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
      w-64
      px-4
      py-2
      rounded-full
      border
      border-gray-300
      focus:outline-none
      focus:ring-2
      focus:ring-red-400
      transition
    "
            />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button className="px-5 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              <Link to="/login"  onClick={clearSearch}>Login</Link>
            </button>

            <div className="relative cursor-pointer">
              <Link to="/cart">
                <FiShoppingCart size={24} />
              </Link>

              <div className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center animate-pulse">
                {totalCartItems}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t shadow-md">
            <ul className="flex flex-col p-4 gap-4 text-lg font-medium">
              <li>
                <Link
                  to="/"
                  onClick={() => {
                    setMenu("shop");
                    setIsOpen(false);
                  }}
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/men"
                  onClick={() => {
                    setMenu("men");
                    setIsOpen(false);
                  }}
                >
                  Men
                </Link>
              </li>

              <li>
                <Link
                  to="/women"
                  onClick={() => {
                    setMenu("women");
                    setIsOpen(false);
                  }}
                >
                  Women
                </Link>
              </li>

              <li>
                <Link
                  to="/kids"
                  onClick={() => {
                    setMenu("kids");
                    setIsOpen(false);
                  }}
                >
                  Kids
                </Link>
              </li>

              <hr className="border-gray-200" />

              <li>
                <Link
                  to="/login"
                  className="text-red-500 font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              </li>

              <li>
                <Link to="/cart" onClick={() => setIsOpen(false)}>
                  Cart (   {totalCartItems})
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
