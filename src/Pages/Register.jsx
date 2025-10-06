import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert("Registered successfully! Please login.");
      navigate("/login");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3>Register</h3>
      <form onSubmit={handleSubmit}>
        {["name","email","password","phone","address"].map((field) => (
          <input
            key={field}
            className="form-control mb-2"
            type={field==="password" ? "password" : "text"}
            placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          />
        ))}
        <button className="btn btn-success w-100" type="submit">Register</button>
      </form>
    </div>
  );
}
