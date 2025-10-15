import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    const res = signup(form);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    nav("/");
  };

  return (
    <div className="auth-box">
      <h2>Create Account</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <label>Full name</label>
        <input name="name" value={form.name} onChange={handle} required />
        <label>Email</label>
        <input name="email" value={form.email} onChange={handle} required />
        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handle} required />
        <div style={{marginTop:10}}>
          <button className="btn" type="submit">Sign up</button>
        </div>
      </form>
    </div>
  );
}
