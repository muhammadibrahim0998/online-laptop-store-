import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext"; // path ستاسو project ته adjust کړئ
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Nav() {
  const { cartItems } = useContext(CartContext);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const count = cartItems.reduce((acc, item) => acc + (item.qty || 1), 0);
    setCartCount(count);
  }, [cartItems]);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* ✅ Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          Laptop Store
        </Link>

        {/* ✅ Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ✅ Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                🏠 Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                💻 Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                ℹ️ About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                📞 Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                🛒 Cart ({cartCount})
              </Link>
            </li>

            {/* ✅ Dropdown for Auth */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="authDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                👤 Account
              </a>
              <ul
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="authDropdown"
              >
                <li>
                  <Link className="dropdown-item" to="/signup">
                    ✍️ Sign Up
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/login">
                    🔐 Login
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <Link className="dropdown-item text-danger" to="/logout">
                    🚪 Logout
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
