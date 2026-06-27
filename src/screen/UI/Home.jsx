import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./style.css";

import png from "../img/burger.png";
import fast from "../img/lpg.png";
import hand from "../img/hand.png";
import charity from "../img/charity.png";
import cash from "../img/cash.png";

const MENU_DATA = [
  {
    id: 1,
    title: "Chocolate Cake",
    category: "dessert",
    price: 6.99,
    desc: "Rich, dark chocolate layers with fudge frosting.",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
  },
  {
    id: 2,
    title: "Cheeseburger",
    category: "fast-food",
    price: 8.99,
    desc: "Juicy beef patty, melted cheddar, lettuce, and secret sauce.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
  },
  {
    id: 3,
    title: "Glazed Donuts",
    category: "dessert",
    price: 4.50,
    desc: "A box of three fresh, melt-in-your-mouth glazed donuts.",
    img: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=500"
  },
  {
    id: 4,
    title: "Pepperoni Pizza",
    category: "fast-food",
    price: 12.99,
    desc: "Classic thin crust loaded with premium pepperoni and mozzarella.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
  },
  {
    id: 5,
    title: "BBQ Chicken Pizza",
    category: "fast-food",
    price: 13.49,
    desc: "Classic thin crust loaded with premium chicken and mozzarella.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
  }
];

function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);


  const filteredMenu = activeCategory === "all" 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeCategory);


  const addToCart = (item) => {
    setCart((prevCart) => {
      const exists = prevCart.find((cartItem) => cartItem.id === item.id);
      if (exists) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };


  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.reduce((acc, item) => {
        if (item.id === id) {
          if (item.quantity === 1) return acc;
          return [...acc, { ...item, quantity: item.quantity - 1 }];
        }
        return [...acc, item];
      }, [])
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="space-bg">

      <header className="navbar-container">
        <nav className="navbar-content">
          <div className="icon">
            FT<span className="dot">.</span>
          </div>

          <ul className="pages-links">
            <li>
              <Link to="/Home" className="nv-link active-link">Home</Link>
            </li>
            <li>
              <Link to="/Contact" className="nv-link">Contact</Link>
            </li>
          </ul>

          <div className="rgt-actions">
            <button className="cart-toggle-btn" onClick={() => setIsCartOpen(true)}>
              🛒 Basket <span className="cart-badge">{cartCount}</span>
            </button>
            <Link to="/">
              <button className="but">Account</button>
            </Link>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="chero">
          <div className="topic">
            <h1>
              DISCOVER <span className="highlight-text">DELICIOUS</span> NEW FLAVORS <br />
              FOR YOUR <span className="highlight-text">NEW</span> JOURNEY
            </h1>
            <div className="new">
              <button onClick={() => window.scrollTo({ top: 850, behavior: 'smooth' })}>
                ORDER NOW +
              </button>
            </div>
          </div>
          <div className="hero-img-wrapper">
            <img src={png || "https://via.placeholder.com/400x300"} alt="Featured Burger" className="rgtimg" />
          </div>
        </div>
      </section>

      <section className="features-section">
        {[
          { img: fast, text: "Fast delivery is a key competitive advantage that reduces cart abandonment." },
          { img: hand, text: "Hygienically packed and fresh ingredients handled carefully." },
          { img: charity, text: "Supporting local communities and sustainable charity operations." },
          { img: cash, text: "Secured checkouts with cash on delivery and fast transaction methods." }
        ].map((feature, idx) => (
          <div className="option-card" key={idx}>
            <div className="feature-icon-box">
              <img src={feature.img || "https://via.placeholder.com/60"} alt="feature icon" />
            </div>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>

      <section className="menu-container">
        <div className="txt">
          <h2>Find what you crave</h2>
          <p>Freshly baked and prepared daily just for you</p>
        </div>

        <div className="filter-buttons">
          {["all", "dessert", "fast-food"].map((category) => (
            <button
              key={category}
              className={`fbtn ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === "all" ? "Show All" : category.replace("-", " ")}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <div key={item.id} className="food-card">
              <div className="card-img-wrapper">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="card-info">
                <h3>{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
                <div className="card-bottom">
                  <span className="price">${item.price.toFixed(1)}</span>
                  <button className="add-to-cart-btn" onClick={() => addToCart(item)}>
                    + Add to Basket
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>Your Basket</h3>
              <button className="close-sidebar-btn" onClick={() => setIsCartOpen(false)}>×</button>
            </div>

            <div className="cart-items-container">
              {cart.length === 0 ? (
                <div className="empty-cart-view">
                  <p>Your basket feels light! Add items to continue.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <img src={item.img} alt={item.title} className="cart-item-thumb" />
                    <div className="cart-item-meta">
                      <h4>{item.title}</h4>
                      <p className="cart-item-price">${(item.price * item.quantity).toFixed(1)}</p>
                      <div className="quantity-controls">
                        <button onClick={() => removeFromCart(item.id)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => addToCart(item)}>+</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-checkout-summary">
                <div className="summary-row">
                  <span>Grand Total:</span>
                  <span className="grand-total-val">${cartTotal.toFixed(1)}</span>
                </div>
                <button className="checkout-action-btn" onClick={() => alert("Forwarding order to payment processing!")}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>FT<span className="dot">.</span></h2>
            <p>Serving premium taste tracks directly to your dining step since 2026.</p>
          </div>
          <div className="footer-links-group">
            <h4>Explore Menu</h4>
            <ul>
              <li onClick={() => setActiveCategory('fast-food')}>Fast Food</li>
              <li onClick={() => setActiveCategory('dessert')}>Desserts</li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Company</h4>
            <ul>
              <li><Link to="/contect">Contact Support</Link></li>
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

export default Home;