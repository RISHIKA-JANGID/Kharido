import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-badge">
            ✨ India's Smart Shopping Destination
          </span>

          <h1>
            Everything You Need.
            <span>All in One Place.</span>
          </h1>

          <p>
            Discover amazing products, unbeatable deals and everyday
            essentials — all at prices you'll love.
          </p>

          <div className="hero-buttons">

            <Link
              to="/products"
              className="hero-primary-button"
            >
              Shop Now
              <span>→</span>
            </Link>

            <Link
              to="/products?category=Electronics"
              className="hero-secondary-button"
            >
              Explore Deals
            </Link>

          </div>

          <div className="hero-features">

            <div className="hero-feature">
              <span>🚚</span>

              <div>
                <strong>Fast Delivery</strong>
                <small>Quick & reliable</small>
              </div>
            </div>

            <div className="hero-feature">
              <span>🔒</span>

              <div>
                <strong>Secure Payment</strong>
                <small>100% protected</small>
              </div>
            </div>

            <div className="hero-feature">
              <span>↩️</span>

              <div>
                <strong>Easy Returns</strong>
                <small>Hassle-free</small>
              </div>
            </div>

          </div>

        </div>

        {/* Right Visual */}
        <div className="hero-visual">

          <div className="hero-glow"></div>

          <div className="hero-main-card">

            <div className="hero-card-top">
              <span>🔥 Trending Now</span>

              <span className="hero-discount">
                UP TO 50% OFF
              </span>
            </div>

            <div className="hero-product-image">

              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
                alt="Wireless headphones"
              />

            </div>

            <div className="hero-product-info">

              <div>
                <h3>
                  Premium Headphones
                </h3>

                <p>
                  Wireless • Powerful Sound
                </p>
              </div>

              <strong>
                ₹1,499
              </strong>

            </div>

            <Link
              to="/products?category=Electronics"
              className="hero-card-button"
            >
              View Deal →
            </Link>

          </div>

          <div className="hero-floating-card hero-floating-top">

            <span>⭐</span>

            <div>
              <strong>4.8/5</strong>
              <small>Customer Rating</small>
            </div>

          </div>

          <div className="hero-floating-card hero-floating-bottom">

            <span>🎁</span>

            <div>
              <strong>Great Deals</strong>
              <small>Every single day</small>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;