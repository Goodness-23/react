import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { state } = useCart();
  const cartCount = state.items.reduce((s, i) => s + i.qty, 0);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/");
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">NaijaShop</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>

      <div className="nav-right">
        <Link to="/cart" className="cart-link" title="Cart">
          <FiShoppingCart size={20} /> <span className="cart-count">{cartCount}</span>
        </Link>

        {user ? (
          <>
            <span className="welcome">Hello, {user.name}</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn small outline">Login</Link>
            <Link to="/signup" className="btn small">Sign up</Link>
          </>
        )}
      </div>
    </header>
  );
}
