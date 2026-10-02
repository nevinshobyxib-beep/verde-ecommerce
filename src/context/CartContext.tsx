"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/types/product";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity: number
  ) => Promise<void>;
  removeFromCart: (
    productId: number
  ) => Promise<void>;
  updateQuantity: (
    productId: number,
    quantity: number
  ) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
};

const CartContext =
  createContext<CartContextType | undefined>(
    undefined
  );

type CartProviderProps = {
  children: ReactNode;
};

const CartProvider = ({
  children,
}: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>(
    []
  );

  const refreshCart = async () => {
    try {
      const response = await fetch(
        "/api/cart",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (response.status === 401) {
        setItems([]);
        return;
      }

      if (!response.ok) {
        throw new Error(
          "Unable to load cart."
        );
      }

      const data = await response.json();

      setItems(data.items || []);
    } catch (error) {
      console.error(
        "Cart fetch error:",
        error
      );
    }
  };

  useEffect(() => {
    refreshCart();
  }, []);

  const addToCart = async (
    product: Product,
    quantity: number
  ) => {
    try {
      const response = await fetch(
        "/api/cart",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: product.id,
            quantity,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to add product to cart."
        );
      }

      await refreshCart();
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      throw error;
    }
  };

  const removeFromCart = async (
    productId: number
  ) => {
    try {
      const response = await fetch(
        `/api/cart/${productId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to remove product."
        );
      }

      await refreshCart();
    } catch (error) {
      console.error(
        "Remove from cart error:",
        error
      );

      throw error;
    }
  };

  const updateQuantity = async (
    productId: number,
    quantity: number
  ) => {
    if (quantity < 1) {
      await removeFromCart(productId);
      return;
    }

    try {
      const response = await fetch(
        `/api/cart/${productId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update cart."
        );
      }

      await refreshCart();
    } catch (error) {
      console.error(
        "Update cart error:",
        error
      );

      throw error;
    }
  };

  const clearCart = async () => {
    try {
      const response = await fetch(
        "/api/cart",
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to clear cart."
        );
      }

      setItems([]);
    } catch (error) {
      console.error(
        "Clear cart error:",
        error
      );

      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartProvider };

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
};