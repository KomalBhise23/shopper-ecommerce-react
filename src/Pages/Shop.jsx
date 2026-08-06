import { useContext } from "react";
import Hero from "../Components/Hero/Hero";
import Popular from "../Components/PopularProduct/Popular";
import NewCollection from "../Components/NewCollection/NewCollection";
import Newsletter from "../Components/Newsletter/Newsletter";
import Footer from "../Components/Footer/Footer";
import ProductCard from "../Components/ProductCard";
import ShopContext from "../Context/ShopContext";
import all_product from "../Components/Assets/all_product";
import useProducts from "../hooks/useProducts";

const Shop = () => {
  const { searchQuery } = useContext(ShopContext);
  

  const filteredProducts = useProducts(all_product);

  /* trim removes white spaces from the search text */
  if (searchQuery.trim()) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-3xl font-bold mb-2">
          Search Results
        </h2>

        <p className="text-gray-500 mb-8">
          {filteredProducts.length} product(s) found for
          <span className="font-semibold text-red-500">
            {" "}
            "{searchQuery}"
          </span>
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-semibold">
              No products found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with another keyword.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <Hero />
      <Popular />
      <NewCollection />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Shop;