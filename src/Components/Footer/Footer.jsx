import logo from "../Assets/logo.png";
import {
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Logo */}
        <div className="flex justify-center items-center gap-3">
          <img
            src={logo}
            alt="Shopper Logo"
            className="w-10 h-10 object-contain"
          />

          <h2 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            SHOPPER
          </h2>
        </div>

        {/* Navigation */}
        <ul className="flex justify-center gap-10 mt-8 text-sm font-medium text-gray-600">

          <li>
            <Link
              to="/about"
              className="hover:text-red-500 transition-colors duration-300"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="hover:text-red-500 transition-colors duration-300"
            >
              Contact
            </Link>
          </li>
          <Link
      to="/terms"
      className="hover:text-red-500 transition-colors duration-300"
    >
      Terms & Conditions
    </Link>

        </ul>

        {/* Social Icons */}
        <div className="flex justify-center gap-5 mt-8">

          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-pink-100 hover:text-pink-600 transition">
            <FaInstagram size={18} />
          </button>

          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition">
            <FaPinterestP size={18} />
          </button>

          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-green-100 hover:text-green-600 transition">
            <FaWhatsapp size={18} />
          </button>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-10"></div>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-500 mt-6">
          © 2026 SHOPPER. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;