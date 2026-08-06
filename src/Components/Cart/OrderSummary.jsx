import { useContext } from "react";
import ShopContext from "../../Context/ShopContext";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const OrderSummary = () => {
  const { cartItems } = useContext(ShopContext);
const navigate = useNavigate();

const handleCheckout = () => {
  if (cartItems.length === 0) {
    toast.error("Your cart is empty.");
    return;
  }

  navigate("/checkout");
};
  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.new_price * item.quantity,
    0
  );

  // Free shipping above ₹999
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;

  const discount = 0;

  const total = subtotal + shipping - discount;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-24">

      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Order Summary
      </h2>

      <div className="space-y-4">

        {/* Subtotal */}
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-900">
            ${subtotal.toFixed(2)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>

          {shipping === 0 ? (
            <span className="font-semibold text-green-600">
              FREE
            </span>
          ) : (
            <span>${shipping}</span>
          )}
        </div>

        {/* Discount */}
        <div className="flex justify-between text-gray-600">
          <span>Discount</span>
          <span>${discount.toFixed(2)}</span>
        </div>

        <div className="border-t border-gray-200 pt-4"></div>

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold">
            Total
          </span>

          <span className="text-2xl font-bold text-slate-900">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* Checkout */}
        <Link to="/checkout">
        <button  onClick={handleCheckout}
          className="
            mt-4
            w-full
            py-3
            rounded-xl
            bg-gradient-to-r
            from-red-500
            to-pink-500
            text-white
            font-semibold
            hover:opacity-90
            transition
          "
        >
          Proceed to Checkout
        </button>
        </Link>

        {/* Shipping Message */}
        <div className="mt-5 text-sm text-gray-500">

          {subtotal < 999 && subtotal > 0 ? (
            <p>
              Add
              <span className="font-semibold text-red-500">
                {" "} ${(999 - subtotal).toFixed(2)}{" "}
              </span>
              more to get
              <span className="font-semibold text-green-600">
                {" "}FREE Shipping
              </span>
            </p>
          ) : (
            <p className="text-green-600 font-medium">
              🎉 You have qualified for FREE Shipping!
            </p>
          )}

        </div>

      </div>
    </div>
  );
};

export default OrderSummary;