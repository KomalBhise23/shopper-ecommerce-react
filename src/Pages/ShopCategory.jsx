import { useContext } from "react";
import all_product from "../Components/Assets/all_product";
import ProductCard from "../Components/ProductCard";
import ShopContext from "../Context/ShopContext";
import useProducts from "../hooks/useProducts";

const ShopCategory = ({ category }) => {
const { sortOption, setSortOption } =
  useContext(ShopContext);

 const categoryProducts = all_product.filter(
  (item) => item.category === category
);

const filteredProducts = useProducts(categoryProducts);

  return (
    <div className="px-6 md:px-12 lg:px-20 mt-10">

      {/* Heading */}
      <div className="mb-12 text-center">
        <span className="inline-block px-4 py-2 rounded-full bg-red-100 text-red-500 text-sm font-semibold uppercase tracking-wider">
          Fashion Collection
        </span>

        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold capitalize">
          {category}
          <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            {" "}
            Collection
          </span>
        </h1>

        <p className="mt-3 text-gray-500 text-lg">
          Explore our latest styles and trends curated specially for you.
        </p>

        <div className="mt-5 flex justify-center items-center gap-3">
          <div className="h-[2px] w-16 bg-red-500 rounded-full"></div>

          <span className="text-sm font-medium text-gray-500">
            {filteredProducts.length} Products Available
          </span>

          <div className="h-[2px] w-16 bg-pink-500 rounded-full"></div>
        </div>
      </div>

      {/* Sort */}
      <div className="flex justify-end mb-8">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          <option value="default">Sort By</option>
          <option value="lowToHigh">Price: Low → High</option>
          <option value="highToLow">Price: High → Low</option>
          <option value="name">Name: A → Z</option>
        </select>
      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-slate-800">
            No products found
          </h2>

          <p className="text-gray-500 mt-3">
            Try searching with another keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopCategory;