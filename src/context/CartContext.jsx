import React, { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext();

const initial = {
  items: JSON.parse(localStorage.getItem("cart_items") || "[]"),
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      {
        const item = action.payload;
        const exists = state.items.find((i) => i.id === item.id);
        if (exists) {
          return {
            ...state,
            items: state.items.map((i) =>
              i.id === item.id ? { ...i, qty: i.qty + 1 } : i
            ),
          };
        }
        return { ...state, items: [...state.items, { ...item, qty: 1 }] };
      }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((i) => (i.id === action.payload ? { ...i, qty: i.qty + 1 } : i)),
      };
    case "DECREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: Math.max(1, i.qty - 1) } : i
        ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product) => dispatch({ type: "ADD", payload: product });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });
  const increment = (id) => dispatch({ type: "INCREMENT", payload: id });
  const decrement = (id) => dispatch({ type: "DECREMENT", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider value={{ state, addToCart, removeFromCart, increment, decrement, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
