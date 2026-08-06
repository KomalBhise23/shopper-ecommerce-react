import { useContext } from "react";
import ShopContext from "../Context/ShopContext";
import CartItem from "../Components/Cart/CartItem";
import OrderSummary from "../Components/Cart/OrderSummary";
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems } = useContext(ShopContext);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
      <div className="bg-white rounded-2xl shadow-sm py-16 px-6 text-center">

  <div className="text-6xl mb-4">🛒</div>

  <h2 className="text-2xl font-bold text-slate-800">
    Your cart is empty
  </h2>

  <p className="text-gray-500 mt-3">
    Looks like you haven't added anything yet.
  </p>

  <Link
    to="/"
    className="
      inline-block
      mt-8
      px-6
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
    Continue Shopping
  </Link>

</div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-5">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <OrderSummary />
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;