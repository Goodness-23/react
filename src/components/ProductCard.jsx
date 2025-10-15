import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="card-link">
        <div className="img-wrap"><img src={product.image} alt={product.title} /></div>
        <h4 className="title">{product.title}</h4>
      </Link>
      <div className="bottom">
        <div className="price">₦{product.price}</div>
        <button className="btn" onClick={() => onAdd(product)}>Add</button>
      </div>
    </div>
  );
}
