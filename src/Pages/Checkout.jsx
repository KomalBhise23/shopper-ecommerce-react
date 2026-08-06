import { useContext, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import ShopContext from "../Context/ShopContext";
import { toast } from "react-hot-toast";

const Checkout = () => {
  const { cartItems } = useContext(ShopContext);
  const navigate = useNavigate();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.new_price * item.quantity,
    0
  );
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      toast.error("Please fill all fields");
      return;
    }

    setIsPlacingOrder(true);

    const orderId = `ORD${Date.now().toString().slice(-6)}`;
    toast.success("Order placed successfully!");

    navigate("/order-success", {
      state: { orderId },
    });
  };

  // Prevent opening Checkout directly when cart is empty
  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Billing Details */}
        <div className="lg:col-span-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Billing Details
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div className="mt-5">
            <label className="block mb-2 font-medium text-slate-700">
              Address
            </label>
            <textarea
              rows={4}
              name="address"
              placeholder="House No, Street, Area..."
              value={formData.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 resize-none focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
            />
          </div>

          {/* Payment */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-lg mb-4">Payment Method</h3>

            <div className="space-y-3">
              <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 cursor-pointer hover:border-red-400 hover:bg-red-50 transition">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={formData.payment === "cod"}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>

              <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 cursor-pointer hover:border-red-400 hover:bg-red-50 transition">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={formData.payment === "card"}
                  onChange={handleChange}
                />
                Credit / Debit Card
              </label>

              <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 cursor-pointer hover:border-red-400 hover:bg-red-50 transition">
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={formData.payment === "upi"}
                  onChange={handleChange}
                />
                UPI
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-start pb-3 border-b border-gray-100 last:border-0"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <span className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </span>
                  </div>
                  <p className="font-semibold">
                    ${(item.new_price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <hr className="my-5" />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={placeOrder}
              disabled={isPlacingOrder}
              className={`w-full mt-6 py-4 text-lg rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold transition ${
                isPlacingOrder ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
              }`}
            >
              {isPlacingOrder ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
