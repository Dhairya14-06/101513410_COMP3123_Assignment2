import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await api.post("/user/signup", {
        username: form.username,
        email: form.email,
        password: form.password,
      });

      setSuccess("Signup successful! Redirecting to login...");
      console.log("Signup response:", res.data);

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);

      if (err.response?.status === 400) {
        setError(err.response.data.message || "Invalid input");
      } else if (err.response?.status === 409) {
        setError("User already exists with this email.");
      } else {
        setError("Signup failed. Please try again.");
      }
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Signup</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>
            Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              style={{ width: "100%" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ width: "100%" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              style={{ width: "100%" }}
            />
          </label>
        </div>

        <button type="submit" style={{ width: "100%" }}>
          Signup
        </button>
      </form>
    </div>
  );
}

export default SignupPage;
