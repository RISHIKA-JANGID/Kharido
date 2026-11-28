
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config";

function Navbar() {
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchCartCount = async () => {
    if (!user?.id || !token) {
      setCartCount(0);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        const count =
          data.products?.reduce(
            (total, item) =>
              total + item.quantity,
            0
          ) || 0;

        setCartCount(count);
      } else {
        setCartCount(0);
      }
    } catch (error) {
      console.error(
        "Cart count error:",
        error
      );

      setCartCount(0);
    }
  };

  useEffect(() => {
    fetchCartCount();

    const handleCartUpdate = () => {
      fetchCartCount();
    };

    const handleStorageChange = () => {
      setUser(
        JSON.parse(
          localStorage.getItem("user")
        )
      );

      fetchCartCount();
    };

    window.addEventListener(
      "cartUpdated",
      handleCartUpdate
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdate
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [user?.id]);

  const handleSearch = (event) => {
    event.preventDefault();

    const value = search.trim();

    if (!value) {
      navigate("/products");
      return;
    }

    navigate(
      `/products?search=${encodeURIComponent(
        value
      )}`
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setCartCount(0);

    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
        >
          Kharido
        </Link>

        {/* SEARCH */}

        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search products..."
          />

          <button type="submit">
            🔍
          </button>
        </form>

        {/* NAVIGATION */}

        <nav className="navbar-links">
          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          {user && (
            <Link to="/orders">
              Orders
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin">
              Admin
            </Link>
          )}

          <Link
            to="/cart"
            className="navbar-cart"
          >
            🛒 Cart

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="navbar-user">
              <span>
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">
              Login
            </Link>
          )}
        </nav>
      </div>

      {/* CATEGORY LINKS */}

      <div className="navbar-categories">
        <Link to="/products?category=Electronics">
          Electronics
        </Link>

        <Link to="/products?category=Fashion">
          Fashion
        </Link>

        <Link to="/products?category=Home">
          Home
        </Link>

        <Link to="/products?category=Beauty">
          Beauty
        </Link>

        <Link to="/products?category=Books">
          Books
        </Link>

        <Link to="/products?category=Sports">
          Sports
        </Link>

        <Link to="/products?category=Grocery">
          Grocery
        </Link>

        <Link to="/products?category=Toys">
          Toys
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
