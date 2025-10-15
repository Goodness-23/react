import React from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { state, increment, decrement, removeFromCart, clearCart } = useCart();
  const items = state.items;
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  if (items.length === 0) return <div className="empty">Your cart is empty</div>;

  return (
    <div>
      <h2 className="page-title">Your Cart</h2>
      <div className="cart-list">
        {items.map((it) => (
          <div key={it.id} className="cart-item">
            <img src={it.image} alt={it.title} />
            <div className="cart-meta">
              <h4>{it.title}</h4>
              <div>₦{it.price} each</div>
              <div className="qty-row">
                <button className="btn small outline" onClick={() => decrement(it.id)}>-</button>
                <div className="qty">{it.qty}</div>
                <button className="btn small" onClick={() => increment(it.id)}>+</button>
              </div>
            </div>
            <div className="cart-right">
              <div className="line-price">₦{(it.price * it.qty).toFixed(2)}</div>
              <button className="btn small outline" onClick={() => removeFromCart(it.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div>Total: <strong>₦{total.toFixed(2)}</strong></div>
        <div>
          <button className="btn outline" onClick={clearCart}>Clear Cart</button>
          <button className="btn" onClick={() => alert("Checkout integration will be added later.")}>Checkout</button>
        </div>
      </div>
    </div>
  );
}
