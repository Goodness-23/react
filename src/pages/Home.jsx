import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <h1>NaijaShop — Fresh & Fast</h1>
          <p>Build your cart with the best items. Responsive, simple, and fast.</p>
          <Link to="/products" className="btn large">Shop Products</Link>
        </div>
        <div className="hero-right">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80" alt="shop" />
        </div>
      </div>
    </div>
  );
}
