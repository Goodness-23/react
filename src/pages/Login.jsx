import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const res = login(form);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    nav("/");
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handle} required />
        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handle} required />
        <div style={{display:"flex", gap:10, marginTop:10}}>
          <button className="btn" type="submit">Login</button>
          <Link to="/signup" className="btn outline">Create account</Link>
        </div>
      </form>
    </div>
  );
}
