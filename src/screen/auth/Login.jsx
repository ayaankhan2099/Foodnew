import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";

function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const savedUser = localStorage.getItem("registeredUser");

    if (!savedUser) {
      setError("No registered account found. Please sign up first.");
      return;
    }

    const parsedUser = JSON.parse(savedUser);

  
    if (credentials.email === parsedUser.email && credentials.password === parsedUser.password) {
  
      localStorage.setItem("isLoggedIn", "true");
      
      navigate("/Home");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="space-bg auth-page">
      <div className="auth-card">
        <div className="icon text-center">FT<span className="dot">.</span></div>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Log in to manage your basket and orders.</p>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleLogin} className="modern-form">
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" name="email" placeholder="john@example.com" 
              value={credentials.email} onChange={handleChange} required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" name="password" placeholder="••••••••" 
              value={credentials.password} onChange={handleChange} required 
            />
          </div>
          <button type="submit" className="form-submit-btn">Log In</button>
        </form>

        <p className="auth-footer">
          Don't have an account yet? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;