import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getCart, addToCartApi, removeFromCartApi, clearCartApi } from '../utils/api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [sessionId, setSessionId] = useState('');
  const [loading, setLoading] = useState(false);
  const [storeItems, setStoreItems] = useState([]);

  useEffect(() => {
    let sid = localStorage.getItem('cart_session_id');
    if (!sid) {
      sid = uuidv4();
      localStorage.setItem('cart_session_id', sid);
    }
    setSessionId(sid);

    const saved = localStorage.getItem('store_cart_items');
    if (saved) {
      try {
        setStoreItems(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('store_cart_items');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('store_cart_items', JSON.stringify(storeItems));
  }, [storeItems]);

  const fetchCart = useCallback(async () => {
    if (!sessionId) return;
    try {
      const data = await getCart(sessionId);
      if (data.success) {
        setCartItems(data.data.items || []);
        setCartCount(data.data.items?.length || 0);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  }, [sessionId]);

  useEffect(() => {
    if (sessionId) {
      fetchCart();
    }
  }, [sessionId, fetchCart]);

  const addToCart = async (propertyId) => {
    setLoading(true);
    try {
      const data = await addToCartApi(sessionId, propertyId);
      if (data.success) {
        setCartItems(data.data.items);
        setCartCount(data.data.items.length);
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Error adding to cart';
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const addStoreItem = (product) => {
    setStoreItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeStoreItem = (productId) => {
    setStoreItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateStoreItemQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeStoreItem(productId);
      return;
    }
    setStoreItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearStoreCart = () => {
    setStoreItems([]);
    localStorage.removeItem('store_cart_items');
  };

  const removeFromCart = async (propertyId) => {
    setLoading(true);
    try {
      const data = await removeFromCartApi(sessionId, propertyId);
      if (data.success) {
        setCartItems(data.data.items);
        setCartCount(data.data.items.length);
        return { success: true };
      }
    } catch (error) {
      return { success: false, message: 'Error removing from cart' };
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      await clearCartApi(sessionId);
      setCartItems([]);
      setCartCount(0);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        loading,
        storeItems,
        addToCart,
        addStoreItem,
        removeStoreItem,
        updateStoreItemQuantity,
        clearStoreCart,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
