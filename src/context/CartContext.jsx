import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, size, color, colorName, quantity = 1 } = action.payload;
      const itemKey = `${product.id}-${size}-${color}`;
      const existingIndex = state.items.findIndex(item => item.itemKey === itemKey);
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [...state.items, { ...product, itemKey, size, color, colorName, quantity }],
      };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, items: state.items.filter(i => i.itemKey !== action.payload) };
    case 'UPDATE_QUANTITY': {
      const { itemKey, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter(i => i.itemKey !== itemKey) };
      }
      return {
        ...state,
        items: state.items.map(i => i.itemKey === itemKey ? { ...i, quantity } : i),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const initialState = { items: [] };

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('fashioncore_cart');
      return saved ? JSON.parse(saved) : init;
    } catch { return init; }
  });

  useEffect(() => {
    localStorage.setItem('fashioncore_cart', JSON.stringify(state));
  }, [state]);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider value={{ items: state.items, itemCount, subtotal, shipping, tax, total, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
