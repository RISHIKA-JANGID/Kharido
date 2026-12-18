import { Link } from "react-router-dom";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">

      {/* Back To Top */}

      <button
        className="footer-top"
        onClick={scrollToTop}
      >
        ↑ Back to top
      </button>


      {/* Main Footer */}

      <div className="footer-main">

        <div className="footer-container">

          {/* Brand */}

          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo"
            >
              <span className="footer-logo-icon">
                K
              </span>

              <span>
                Kharido
              </span>
            </Link>

            <p>
              Your trusted destination for
              everyday shopping. Discover
              great products, amazing deals
              and a better way to shop online.
            </p>

            <div className="footer-socials">

              <a
                href="#"
                aria-label="Facebook"
                onClick={(event) =>
                  event.preventDefault()
                }
              >
                f
              </a>

              <a
                href="#"
                aria-label="Instagram"
                onClick={(event) =>
                  event.preventDefault()
                }
              >
                ◎
              </a>

              <a
                href="#"
                aria-label="Twitter"
                onClick={(event) =>
                  event.preventDefault()
                }
              >
                𝕏
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                onClick={(event) =>
                  event.preventDefault()
                }
              >
                in
              </a>

            </div>

          </div>


          {/* Shop */}

          <div className="footer-column">

            <h3>
              Shop
            </h3>

            <Link to="/products">
              All Products
            </Link>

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

          </div>


          {/* Categories */}

          <div className="footer-column">

            <h3>
              Categories
            </h3>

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

            <Link to="/products">
              Today's Deals
            </Link>

          </div>


          {/* Customer Service */}

          <div className="footer-column">

            <h3>
              Customer Service
            </h3>

            <Link to="/orders">
              Track Orders
            </Link>

            <Link to="/cart">
              Shopping Cart
            </Link>

            <Link to="/login">
              My Account
            </Link>

            <Link to="/products">
              Help Center
            </Link>

            <Link to="/products">
              Returns
            </Link>

          </div>


          {/* Contact */}

          <div className="footer-column footer-contact">

            <h3>
              Contact Us
            </h3>

            <div className="footer-contact-item">

              <span>
                📍
              </span>

              <p>
                Jaipur, Rajasthan
                <br />
                India
              </p>

            </div>

            <div className="footer-contact-item">

              <span>
                📧
              </span>

              <p>
                support@kharido.com
              </p>

            </div>

            <div className="footer-contact-item">

              <span>
                📞
              </span>

              <p>
                +91 98765 43210
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* Trust Section */}

      <div className="footer-trust">

        <div className="footer-trust-container">

          <div className="footer-trust-item">

            <span>
              🚚
            </span>

            <div>
              <strong>
                Fast Delivery
              </strong>

              <small>
                Quick & reliable shipping
              </small>
            </div>

          </div>


          <div className="footer-trust-item">

            <span>
              🔒
            </span>

            <div>
              <strong>
                Secure Payments
              </strong>

              <small>
                100% secure checkout
              </small>
            </div>

          </div>


          <div className="footer-trust-item">

            <span>
              ↩️
            </span>

            <div>
              <strong>
                Easy Returns
              </strong>

              <small>
                Hassle-free returns
              </small>
            </div>

          </div>


          <div className="footer-trust-item">

            <span>
              ⭐
            </span>

            <div>
              <strong>
                Trusted Shopping
              </strong>

              <small>
                Shop with confidence
              </small>
            </div>

          </div>

        </div>

      </div>


      {/* Bottom */}

      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © {new Date().getFullYear()} Kharido.
            All rights reserved.
          </p>

          <div>

            <Link to="/">
              Privacy Policy
            </Link>

            <Link to="/">
              Terms & Conditions
            </Link>

            <Link to="/">
              Sitemap
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;