import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";

function SignUp() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all mandatory fields.");
      return;
    }


    localStorage.setItem("registeredUser", JSON.stringify(formData));
    

    navigate("/login");
  };

  return (
    <div className="space-bg auth-page">
      <div className="auth-card">
        <div className="icon text-center">FT<span className="dot">.</span></div>
        <h2>Create an Account</h2>
        <p className="auth-subtitle">Join us to discover delicious new flavors.</p>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSignUp} className="modern-form">
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" name="name" placeholder="John Doe" 
              value={formData.name} onChange={handleChange} 
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" name="email" placeholder="john@example.com" 
              value={formData.email} onChange={handleChange} required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" name="password" placeholder="••••••••" 
              value={formData.password} onChange={handleChange} required 
            />
          </div>
          <button type="submit" className="form-submit-btn">Sign Up</button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;