import { useContext } from "react";
import { FaTrash } from "react-icons/fa";
import ShopContext from "../../Context/ShopContext";

const CartItem = ({ item }) => {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(ShopContext);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-4 md:p-5">

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center gap-5">

        {/* Image */}
        <div className="bg-gray-50 rounded-xl p-3">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h2 className="font-semibold text-lg text-slate-900 line-clamp-2">
            {item.name}
          </h2>

          <p className="text-sm text-gray-500 mt-1 capitalize">
            {item.category}
          </p>

          <div className="flex items-center gap-3 mt-3">
            <span className="text-xl font-bold text-red-500">
              ${item.new_price}
            </span>

            <span className="text-gray-400 line-through">
              ${item.old_price}
            </span>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center border rounded-lg overflow-hidden">

          <button
            onClick={() => decreaseQuantity(item.id)}
            className="px-3 py-2 hover:bg-gray-100 transition"
          >
            −
          </button>

          <span className="px-4 font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="px-3 py-2 hover:bg-gray-100 transition"
          >
            +
          </button>

        </div>

        {/* Total */}
        <div className="min-w-[100px] text-right">
          <h3 className="text-xl font-bold">
            ${(item.new_price * item.quantity).toFixed(2)}
          </h3>
        </div>

        {/* Remove */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 hover:text-red-700 transition"
        >
          <FaTrash size={18} />
        </button>

      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">

        <div className="flex gap-4">

          <div className="bg-gray-50 rounded-xl p-2 flex-shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">

            <h2 className="font-semibold line-clamp-2">
              {item.name}
            </h2>

            <div className="flex gap-2 mt-2">
              <span className="text-red-500 font-bold">
                ${item.new_price}
              </span>

              <span className="line-through text-gray-400">
                ${item.old_price}
              </span>
            </div>

          </div>

        </div>

        <div className="border-t mt-4 pt-4 flex justify-between items-center">

          {/* Quantity */}
          <div className="flex items-center border rounded-lg overflow-hidden">

            <button
              onClick={() => decreaseQuantity(item.id)}
              className="px-3 py-2"
            >
              −
            </button>

            <span className="px-4 font-semibold">
              {item.quantity}
            </span>

            <button
              onClick={() => increaseQuantity(item.id)}
              className="px-3 py-2"
            >
              +
            </button>

          </div>

          {/* Total */}
          <h3 className="font-bold">
            ${(item.new_price * item.quantity).toFixed(2)}
          </h3>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            <FaTrash />
          </button>

        </div>

      </div>

    </div>
  );
};

export default CartItem;