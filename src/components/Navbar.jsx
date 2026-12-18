import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (search.trim() === "") {
      return;
    }

    navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
  };

  const handleCategory = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">K</span>

          <span className="logo-text">
            Kharido
          </span>
        </Link>

        {/* Search */}
        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">
            🔍
          </button>
        </form>

        {/* Desktop Navigation */}
        <nav className="navbar-actions">

          <Link to="/login" className="nav-action">
            <span className="nav-icon">👤</span>

            <span>
              <small>Hello, Sign in</small>
              <strong>Account</strong>
            </span>
          </Link>

          <Link to="/orders" className="nav-action">
            <span className="nav-icon">📦</span>

            <span>
              <small>Track</small>
              <strong>Orders</strong>
            </span>
          </Link>

          <Link to="/cart" className="cart-action">
            <span className="cart-icon">🛒</span>
            <strong>Cart</strong>
          </Link>

        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Category Navigation */}
      <div className="category-navbar">

        <div className="category-container">

          <button
            className="all-category-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰ All Categories
          </button>

          <button onClick={() => handleCategory("Electronics")}>
            Electronics
          </button>

          <button onClick={() => handleCategory("Fashion")}>
            Fashion
          </button>

          <button onClick={() => handleCategory("Home")}>
            Home
          </button>

          <button onClick={() => handleCategory("Beauty")}>
            Beauty
          </button>

          <button onClick={() => handleCategory("Books")}>
            Books
          </button>

          <button onClick={() => handleCategory("Sports")}>
            Sports
          </button>

          <button onClick={() => handleCategory("Grocery")}>
            Grocery
          </button>

          <button onClick={() => handleCategory("Toys")}>
            Toys
          </button>

        </div>

      </div>

      {/* Mobile Category Menu */}
      {menuOpen && (
        <div className="mobile-category-menu">

          <button onClick={() => handleCategory("Electronics")}>
            📱 Electronics
          </button>

          <button onClick={() => handleCategory("Fashion")}>
            👕 Fashion
          </button>

          <button onClick={() => handleCategory("Home")}>
            🏠 Home
          </button>

          <button onClick={() => handleCategory("Beauty")}>
            💄 Beauty
          </button>

          <button onClick={() => handleCategory("Books")}>
            📚 Books
          </button>

          <button onClick={() => handleCategory("Sports")}>
            ⚽ Sports
          </button>

          <button onClick={() => handleCategory("Grocery")}>
            🛒 Grocery
          </button>

          <button onClick={() => handleCategory("Toys")}>
            🧸 Toys
          </button>

        </div>
      )}

    </header>
  );
}

export default Navbar;