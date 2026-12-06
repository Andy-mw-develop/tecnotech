import React, { createContext, useContext, useState } from "react";

// 1. Creamos el contexto
const CartContext = createContext();

// 2. Creamos el Proveedor (Provider) que envolverá la aplicación
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Función para agregar productos al carrito
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Calculamos el número total de productos en el carrito
  const count = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, count, isOpen, setIsOpen, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Creamos el Hook personalizado para usar el carrito fácilmente
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }
  return context;
}