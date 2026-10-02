
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type WishlistContextType = {
  savedProductIds: number[];
  addToWishlist: (
    productId: number
  ) => Promise<{
    success: boolean;
    requiresLogin?: boolean;
    message?: string;
  }>;
  removeFromWishlist: (
    productId: number
  ) => Promise<void>;
  isSaved: (productId: number) => boolean;
  refreshWishlist: () => Promise<void>;
};

const WishlistContext =
  createContext<
    WishlistContextType | undefined
  >(undefined);

type WishlistProviderProps = {
  children: ReactNode;
};

export const WishlistProvider = ({
  children,
}: WishlistProviderProps) => {
  const [savedProductIds, setSavedProductIds] =
    useState<number[]>([]);

  const refreshWishlist = async () => {
    try {
      const response = await fetch(
        "/api/wishlist",
        {
          cache: "no-store",
        }
      );

      if (response.status === 401) {
        setSavedProductIds([]);
        return;
      }

      if (!response.ok) {
        throw new Error(
          "Unable to load wishlist."
        );
      }

      const data = await response.json();

      const productIds = (
        data.items || []
      ).map(
        (item: {
          product: {
            id: number;
          };
        }) => item.product.id
      );

      setSavedProductIds(productIds);
    } catch (error) {
      console.error(
        "Wishlist fetch error:",
        error
      );
    }
  };

  useEffect(() => {
    refreshWishlist();
  }, []);

  const addToWishlist = async (
    productId: number
  ) => {
    const response = await fetch(
      "/api/wishlist",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
        }),
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      return {
        success: false,
        requiresLogin: true,
        message:
          data.message ||
          "Please sign in to save products.",
      };
    }

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Unable to save product."
      );
    }

    setSavedProductIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds
        : [...currentIds, productId]
    );

    return {
      success: true,
    };
  };

  const removeFromWishlist = async (
    productId: number
  ) => {
    const response = await fetch(
      `/api/wishlist/${productId}`,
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

    setSavedProductIds((currentIds) =>
      currentIds.filter(
        (id) => id !== productId
      )
    );
  };

  const isSaved = (productId: number) => {
    return savedProductIds.includes(
      productId
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        savedProductIds,
        addToWishlist,
        removeFromWishlist,
        isSaved,
        refreshWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(
    WishlistContext
  );

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};
