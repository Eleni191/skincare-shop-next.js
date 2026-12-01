// components/CartContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// 1. Define what a product looks like
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  brand: string;
};

// 2. Define what the basket can do
type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  cartTotal: number;
};

// 3. Create the actual Basket
const CartContext = createContext<CartContextType | undefined>(undefined);

// 4. Create a "Provider" that wraps your app and holds the items
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]); // Adds item to basket
    alert(`${product.name} added to cart!`);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id)); // Removes item
  };

  // Calculates total price
  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

// 5. A shortcut so you don't have to write "useContext(CartContext)" every time
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}