import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./error.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="space-bg error-layout">
      {/* Consistent Shared Navbar */}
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
              <Link to="/contect" className="nv-link">Contact</Link>
            </li>
          </ul>

          <div className="rgt-actions">
            <Link to="/signup">
              <button className="but">Account</button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="error-container">
        <div className="error-graphic">
          4<span className="highlight-text">0</span>4
        </div>
        
        <h2>Whoops! Page Not Found</h2>
        <p className="error-message">
          It looks like the dish you're trying to order isn't on our menu anymore. 
          Let's get you back to the kitchen!
        </p>

        <div className="error-actions">
          <button className="back-btn-secondary" onClick={() => navigate(-1)}>
            ← Go Back
          </button>
          <Link to="/Home">
            <button className="back-btn-primary">
              Back to Home 
            </button>
          </Link>
        </div>
      </main>

      <footer className="footer-container">
        <div className="footer-bottom-bar">
          <p>&copy; 2026 FT Foodways Network. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default NotFound;