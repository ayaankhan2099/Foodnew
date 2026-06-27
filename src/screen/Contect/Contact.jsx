import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./contect.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="space-bg">
      <header className="navbar-container">
        <nav className="navbar-content">
          <div className="icon">
            FT<span className="dot">.</span>
          </div>

          <ul className="pages-links">
            <li>
              <Link to="/Home" className="nv-link">Home</Link>
            </li>
            <li>
              <Link to="/Contact" className="nv-link active-link">Contact</Link>
            </li>
          </ul>

          <div className="rgt-actions">
            <Link to="/">
              <button className="but">Account</button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="contact-wrapper">
        <div className="contact-hero">
          <h1>Get In Touch With <span className="highlight-text">FT.</span></h1>
          <p>Have a question about an order, our menu, or catering services? Drop us a line!</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-details">
                <h4>Our Headquarters</h4>
                <p>123 Gourmet Boulevard, Food District</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-details">
                <h4>Hotline Support</h4>
                <p>+1 (555) 345-6789</p>
                <span>Mon - Sun: 9:00 AM - 11:00 PM</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-details">
                <h4>Electronic Mail</h4>
                <p>support@ftfoodways.com</p>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            {submitted && (
              <div className="success-banner">
               Thank you! Your message has been routed to our support kitchen. We will reply shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="modern-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Order Tracking, Catering Inquiry, etc."
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your request here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>FT<span className="dot">.</span></h2>
            <p>Serving premium taste tracks directly to your dining step since 2026.</p>
          </div>
          <div className="footer-links-group">
            <h4>Explore Menu</h4>
            <ul>
              <li><Link to="/Home" style={{ color: 'inherit', textDecoration: 'none' }}>Fast Food</Link></li>
              <li><Link to="/Home" style={{ color: 'inherit', textDecoration: 'none' }}>Desserts</Link></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Company</h4>
            <ul>
              <li><Link to="/Contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact Support</Link></li>
              <li>Privacy Policies</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom-bar">
          <p>&copy; 2026 FT Foodways Network. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Contact;