import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const API_URL = "https://fakestoreapi.com/products";
export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios.get(`${API_URL}/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    if (!user) {
      nav("/login");
      return;
    }
    addToCart(product);
    nav("/cart");
  };

  if (loading) return <Loader />;
  if (!product) return <p className="empty">Product not found</p>;

  return (
    <div className="details">
      <div className="details-left">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="details-right">
        <h2>{product.title}</h2>
        <p className="muted">{product.category}</p>
        <h3 className="price">₦{product.price}</h3>
        <p className="desc">{product.description}</p>
        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={handleAdd}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
