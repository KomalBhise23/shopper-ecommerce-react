import { Link } from "react-router-dom";
import { useContext } from "react";
import ShopContext from "../Context/ShopContext";

const ProductCard = ({ product }) => {
  const {addToCart} = useContext(ShopContext);
  return (
   <div className="h-full flex flex-col">
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-transform duration-300 hover:-translate-y-2">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-72 object-contain bg-gray-50"
          />

          {product.old_price > product.new_price && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Sale
            </span>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-[56px]">
            {product.name}
          </h3>

          <div className="flex items-center gap-3 mt-3">
            <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent font-bold text-xl">
              ${product.new_price}
            </span>

            <span className="text-gray-400 line-through">
              ${product.old_price}
            </span>
          </div>
          
        </div>
      </div>
    </Link>
    <button onClick={()=>addToCart(product)}
            className="
  mt-5 w-full py-3 rounded-xl
  border border-slate-700
  bg-slate-50
  text-slate-800
  hover:bg-slate-800
  hover:text-white
  transition duration-300
  "
          >
            Add to Cart
          </button>
          </div>
  );
};

export default ProductCard;
