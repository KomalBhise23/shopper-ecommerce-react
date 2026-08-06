import { useParams } from "react-router-dom";
import { useState, useContext } from "react";
import all_product from "../Components/Assets/all_product";
import RelatedProducts from "../Components/RelatedProducts/RelatedProducts";
import ShopContext from "../Context/ShopContext";


const Product = () => {
  const { productId } = useParams();
  const {addToCart} = useContext(ShopContext);

  const product = all_product.find(
    (item) => item.id === Number(productId)
  );

  const [selectedSize, setSelectedSize] = useState("M");

  const sizes = ["S", "M", "L", "XL", "XXL"];



  if (!product) {
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Product not found.
      </div>
    );
  }

  return (
    <>
      <section className="max-w-7xl md:max-w-5xl mx-auto px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-12 gap-6 items-start">

          {/* Image */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[280px] md:h-[370px] lg:h-[420px] object-cover object-top hover:scale-105 transition duration-500"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="text-yellow-500 text-lg">★★★★★</div>
              <span className="text-gray-500 text-sm">
                (124 Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-5">
              <span className="text-3xl font-bold text-red-500">
                ${product.new_price}
              </span>

              <span className="text-2xl text-gray-400 line-through">
                ${product.old_price}
              </span>
            </div>

            {/* Description */}
            <div className="mt-6">
              <p className="font-semibold">Description</p>

              <h3 className="font-semibold text-lg mb-2">
                {product.name}
              </h3>

              <p className="text-gray-600 leading-7">
                Elevate your wardrobe with this premium fashion piece.
                Designed with comfort, durability, and style in mind.
                Perfect for everyday wear and special occasions.
              </p>
            </div>

            {/* Size */}
            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-4">
                Select Size
              </h3>

              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-11 h-11 rounded-lg border text-sm font-medium transition-all duration-300 ${
                      selectedSize === size
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-300 hover:border-slate-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="mt-8 border-t pt-5">
              <p className="text-gray-600">
                Category:
                <span className="ml-2 font-semibold capitalize text-slate-900">
                  {product.category}
                </span>
              </p>
            </div>
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-md p-5 sticky top-24">

              <div>
                <span className="text-2xl font-bold text-red-500">
                  ${product.new_price}
                </span>

                <p className="text-gray-400 line-through text-sm mt-1">
                  ${product.old_price}
                </p>
              </div>

              {/* Quantity */}
              <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                  Quantity
                </label>

                <select className="w-full border border-gray-300 rounded-lg p-2.5">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                </select>
              </div>

              {/* Buttons */}
              <button onClick={()=>addToCart(product)} className="mt-5 w-full py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-black transition">
                Add To Cart
              </button>

              <button className="mt-3 w-full py-3 rounded-xl border border-slate-300 bg-slate-50 hover:border-slate-900 transition">
                Buy Now
              </button>

              {/* Delivery */}
              <div className="mt-6 border-t pt-5">
                <h4 className="font-semibold text-sm mb-3">
                  Delivery Information
                </h4>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✓ Free Shipping above ₹999</li>
                  <li>✓ Easy 7-Day Returns</li>
                  <li>✓ Cash On Delivery</li>
                  <li>✓ Secure Payments</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RelatedProducts product={product} />
      </div>
    </>
  );
};

export default Product;