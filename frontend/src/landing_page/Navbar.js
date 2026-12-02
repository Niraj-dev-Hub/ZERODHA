import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-navbar">
      <nav className="navbar border-bottom navbar-expand-lg" aria-label="Main navigation">
        <div className="container site-navbar__inner">
          <Link className="navbar-brand" to="/" aria-label="Zerodha home">
            <img
              src="media/images/logo.svg"
              alt="Zerodha"
              style={{ width: "180px", maxWidth: "55vw", height: "auto" }}
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav site-navbar__links">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/signup">
                  Signup
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/about">
                 About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/product">
                Products
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/pricing">
                 Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active " to="/support">
                 Support
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
