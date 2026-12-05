"use client";

import { useState } from "react";

export default function CartPage() {
  const [items, setItems] = useState<string[]>([]);

  return (
    <main className="container" style={{ padding: 40 }}>
      <h1>My Shopping Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        items.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      )}
      <button onClick={() => setItems([])}>Clear Cart</button>
    </main>
  );
}
