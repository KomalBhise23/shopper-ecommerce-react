import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import ShopContext from "./ShopContext";

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

    
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  //Clear search
  const clearSearch = () => {
    setSearchQuery("");
  };

  // Add Product to Cart
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      toast.success("Quantity increased");
    } else {
      toast.success(`${product.name} added to cart`);
    }

    setCartItems((prevItems) => {
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          new_price: product.new_price,
          old_price: product.old_price,
          category: product.category,
          quantity: 1,
        },
      ];
    });
  };

  // ==========================
  // Increase Quantity
  // ==========================
  const increaseQuantity = (id) => {
    toast.success("Quantity increased");

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // ==========================
  // Decrease Quantity
  // ==========================
  const decreaseQuantity = (id) => {
    const currentItem = cartItems.find((item) => item.id === id);

    if (!currentItem) return;

    if (currentItem.quantity === 1) {
      toast("Item removed from cart", {
        icon: "🗑️",
      });
    } else {
      toast.success("Quantity decreased");
    }

    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // ==========================
  // Remove Product
  // ==========================
  const removeFromCart = (id) => {
    toast("Item removed from cart", {
      icon: "🗑️",
    });

    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
  setCartItems([]);
};

  // ==========================
  // Cart Badge Count
  // ==========================
  const getTotalCartItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const contextValue = {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getTotalCartItems,

    searchQuery,
    setSearchQuery,
    clearSearch,
    sortOption,
setSortOption,
  };

  return (
    <ShopContext.Provider value={contextValue}>{children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
