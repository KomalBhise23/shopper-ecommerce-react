import { useContext } from "react";
import ShopContext from "../Context/ShopContext";
import useDebounce from "./useDebounce";

const useProducts = (products) => {
  const { searchQuery, sortOption } = useContext(ShopContext);

  // Debounce search query
  const debouncedSearch = useDebounce(searchQuery, 500);

  const filteredProducts = products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortOption) {
        case "lowToHigh":
          return a.new_price - b.new_price;

        case "highToLow":
          return b.new_price - a.new_price;

        case "name":
          return a.name.localeCompare(b.name);

        default:
          return 0;
      }
    });

  return filteredProducts;
};

export default useProducts;