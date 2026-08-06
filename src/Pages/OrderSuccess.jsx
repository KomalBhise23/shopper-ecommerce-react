import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useContext } from "react";
import ShopContext from "../Context/ShopContext";

const OrderSuccess = () => {
  const location = useLocation();
  const { clearCart } = useContext(ShopContext);

  const orderId = location.state?.orderId || "N/A";

  const handleContinueShopping = () => {
    clearCart();
  };

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-10 max-w-lg w-full text-center">

        <FaCheckCircle
          className="text-green-500 mx-auto mb-6"
          size={80}
        />

        <h1 className="text-3xl font-bold text-slate-900">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          Thank you for shopping with us.
          Your order has been placed successfully and will be delivered soon.
        </p>

        <div className="mt-6 bg-gray-50 rounded-xl p-4">
          <p className="text-gray-500 text-sm">
            Order ID
          </p>

          <h2 className="text-xl font-bold text-slate-900">
            {orderId}
          </h2>
        </div>

        <Link to="/">
          <button
            onClick={handleContinueShopping}
            className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
          >
            Continue Shopping
          </button>
        </Link>

      </div>
    </section>
  );
};

export default OrderSuccess;