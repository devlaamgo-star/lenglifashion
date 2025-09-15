import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

// Types
export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  qty: number;
  variantId?: string;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface UserData {
  contact?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shipping?: {
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  billing?: {
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    sameAsShipping: boolean;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  totals: CartTotals;
  user: UserData;
  createdAt: string;
  status: 'pending' | 'completed' | 'cancelled';
}

interface CartState {
  items: CartItem[];
  user: UserData;
  orders: Order[];
}

type CartAction =
  | { type: 'ADD_TO_CART'; payload: { item: Omit<CartItem, 'qty'>; qty: number } }
  | { type: 'REMOVE_FROM_CART'; payload: { id: string } }
  | { type: 'UPDATE_QTY'; payload: { id: string; qty: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_USER'; payload: UserData }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'LOAD_FROM_STORAGE'; payload: CartState };

interface CartContextType extends CartState {
  addToCart: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  setUser: (user: UserData) => void;
  addOrder: (order: Order) => void;
  buyNow: (item: Omit<CartItem, 'qty'>) => void;
  getTotals: () => CartTotals;
  getCartCount: () => number;
  formatCurrency: (amount: number) => string;
  generateOrderId: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Configuration
const CONFIG = {
  TAX_RATE: 0.08,
  SHIPPING_FLAT: 8.00,
  STORAGE_KEYS: {
    CART: 'stitchstone_cart_v1',
    USER: 'stitchstone_user_v1',
    ORDERS: 'stitchstone_orders_v1'
  }
};

// Reducer
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { item, qty } = action.payload;
      const existingIndex = state.items.findIndex(cartItem => cartItem.id === item.id);
      
      if (existingIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex].qty += qty;
        return { ...state, items: updatedItems };
      } else {
        return { 
          ...state, 
          items: [...state.items, { ...item, qty }] 
        };
      }
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id)
      };
    
    case 'UPDATE_QTY': {
      const { id, qty } = action.payload;
      if (qty <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== id)
        };
      }
      
      const updatedItems = state.items.map(item =>
        item.id === id ? { ...item, qty } : item
      );
      return { ...state, items: updatedItems };
    }
    
    case 'CLEAR_CART':
      return { ...state, items: [] };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    
    case 'LOAD_FROM_STORAGE':
      return action.payload;
    
    default:
      return state;
  }
}

// Initial state
const initialState: CartState = {
  items: [],
  user: {},
  orders: []
};

// Cart Provider
export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const cartData = localStorage.getItem(CONFIG.STORAGE_KEYS.CART);
      const userData = localStorage.getItem(CONFIG.STORAGE_KEYS.USER);
      const ordersData = localStorage.getItem(CONFIG.STORAGE_KEYS.ORDERS);

      const loadedState: CartState = {
        items: cartData ? JSON.parse(cartData) : [],
        user: userData ? JSON.parse(userData) : {},
        orders: ordersData ? JSON.parse(ordersData) : []
      };

      dispatch({ type: 'LOAD_FROM_STORAGE', payload: loadedState });
    } catch (error) {
      console.error('Error loading cart data from localStorage:', error);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEYS.CART, JSON.stringify(state.items));
      localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(state.user));
      localStorage.setItem(CONFIG.STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
    } catch (error) {
      console.error('Error saving cart data to localStorage:', error);
    }
  }, [state]);

  // Actions
  const addToCart = (item: Omit<CartItem, 'qty'>, qty = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { item, qty } });
  };

  const removeFromCart = (id: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
  };

  const updateQty = (id: string, qty: number) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setUser = (user: UserData) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const addOrder = (order: Order) => {
    dispatch({ type: 'ADD_ORDER', payload: order });
  };

  const buyNow = (item: Omit<CartItem, 'qty'>) => {
    clearCart();
    addToCart(item, 1);
    // Navigation will be handled by the component
  };

  // Computed values
  const getTotals = (): CartTotals => {
    const subtotal = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal > 0 ? CONFIG.SHIPPING_FLAT : 0;
    const tax = subtotal * CONFIG.TAX_RATE;
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  };

  const getCartCount = () => {
    return state.items.reduce((sum, item) => sum + item.qty, 0);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const generateOrderId = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `SS-${timestamp}-${random}`;
  };

  const value: CartContextType = {
    ...state,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    setUser,
    addOrder,
    buyNow,
    getTotals,
    getCartCount,
    formatCurrency,
    generateOrderId
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
