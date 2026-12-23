import { useState } from "react";

import { initialCartItems } from "../mocks/cartItems.js";

export function useCart() {
  const [items, setItems] = useState(initialCartItems);

  function updateQuantity(id, quantity) {
    setItems(items.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return { items, updateQuantity, removeItem };
}
