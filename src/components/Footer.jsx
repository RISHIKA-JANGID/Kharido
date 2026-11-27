import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">

          <h2>
            Kharido
          </h2>

          <p>
            Everything you need, all in one place.
          </p>

        </div>

        <div className="footer-section">

          <h3>
            Quick Links
          </h3>

          <Link to="/">
            Home
          </Link>

          <Link to="/cart">
            Cart
          </Link>

          <Link to="/orders">
            Orders
          </Link>

        </div>

        <div className="footer-section">

          <h3>
            Account
          </h3>

          <Link to="/login">
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Kharido. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;