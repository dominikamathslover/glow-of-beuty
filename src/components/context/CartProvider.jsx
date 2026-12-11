import { useEffect, useMemo, useReducer } from "react";
import { CartContext } from "./CartContext";

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const quantity = action.quantity ?? 1;
      const exists = state.find((item) => item.id === action.product.id);

      if (exists) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...state, { ...action.product, quantity }];
    }
    case "decrease":
      return state.map((item) =>
        item.id === action.product.id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      );
    case "remove":
      return state.filter((item) => item.id !== action.product.id);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    () => JSON.parse(localStorage.getItem("cart")) ?? [],
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}
