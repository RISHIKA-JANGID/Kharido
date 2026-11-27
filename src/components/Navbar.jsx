
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    if (!user?.id) {
      setCartCount(0);
      return;
    }

    const fetchCartCount = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/cart/${user.id}`
        );

        const data = await response.json();

        const count =
          data.products?.reduce(
            (sum, item) =>
              sum + item.quantity,
            0
          ) || 0;

        setCartCount(count);
      } catch (error) {
        console.error(
          "Cart count error:",
          error
        );
      }
    };

    fetchCartCount();

    const interval = setInterval(
      fetchCartCount,
      3000
    );

    return () => clearInterval(interval);
  }, [user?.id]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) {
      navigate("/");
      return;
    }

    navigate(
      `/?search=${encodeURIComponent(
        search.trim()
      )}`
    );

    setSearch("");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setCartCount(0);
    setMenuOpen(false);

    navigate("/login");
  };

  return (
    <header className="navbar">

      {/* TOP NAVBAR */}

      <div className="navbar-top">

        <Link
          to="/"
          className="logo"
        >
          Kharido
        </Link>

        <form
          className="search"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search Kharido..."
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
          />

          <button type="submit">
            🔍
          </button>
        </form>

        <div className="nav-links">

          {user ? (
            <div className="user-menu">

              <button
                className="user-button"
                onClick={() =>
                  setMenuOpen(!menuOpen)
                }
              >
                👤 {user.name}
                <span>▼</span>
              </button>

              {menuOpen && (
                <div className="user-dropdown">

                  <Link
                    to="/orders"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                  >
                    📦 My Orders
                  </Link>

                  <Link
                    to="/cart"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                  >
                    🛒 Cart
                  </Link>

                  <button
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </button>

                </div>
              )}

            </div>
          ) : (
            <>
              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                Register
              </Link>
            </>
          )}

          <Link
            to="/cart"
            className="cart-link"
          >
            🛒 Cart

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </Link>

        </div>

      </div>


      {/* CATEGORY NAVBAR */}

      <div className="navbar-bottom">

        <Link to="/">
          All
        </Link>

        <Link to="/?category=Electronics">
          Electronics
        </Link>

        <Link to="/?category=Fashion">
          Fashion
        </Link>

        <Link to="/?category=Home">
          Home
        </Link>

        <Link to="/?category=Beauty">
          Beauty
        </Link>

        <Link to="/?category=Books">
          Books
        </Link>

        <Link to="/?category=Sports">
          Sports
        </Link>

        <Link to="/?category=Grocery">
          Grocery
        </Link>

        <Link to="/?category=Toys">
          Toys
        </Link>

      </div>

    </header>
  );
}

export default Navbar;
