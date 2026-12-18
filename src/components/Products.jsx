import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="products">
        <div className="products-header">
          <div>
            <span className="products-label">SHOP NOW</span>
            <h2>Featured Products</h2>
            <p>Discover our most popular products</p>
          </div>
        </div>

        <div className="products-loading">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="products">

      {/* Header */}

      <div className="products-header">

        <div>
          <span className="products-label">
            SHOP NOW
          </span>

          <h2>
            Featured Products
          </h2>

          <p>
            Discover our most popular products
          </p>
        </div>

        <Link
          to="/products"
          className="products-view-all"
        >
          View All →
        </Link>

      </div>


      {/* Products */}

      {products.length === 0 ? (

        <div className="products-empty">
          <div>🛍️</div>

          <h3>
            No products available
          </h3>

          <p>
            Products will appear here once they are added.
          </p>
        </div>

      ) : (

        <div className="product-container">

          {products.map((product) => (

            <div
              className="product-card"
              key={product._id}
            >

              {/* Image */}

              <Link
                to={`/product/${product._id}`}
                className="product-card-image"
              >

                {product.discount > 0 && (
                  <span className="product-discount">
                    {product.discount}% OFF
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

              </Link>


              {/* Product Info */}

              <div className="product-card-info">

                <span className="product-category">
                  {product.category}
                </span>

                <Link
                  to={`/product/${product._id}`}
                  className="product-title"
                >
                  {product.name}
                </Link>


                {/* Rating */}

                <div className="product-rating">

                  <span className="product-rating-stars">
                    {"★".repeat(
                      Math.round(product.rating || 0)
                    )}
                  </span>

                  <span className="product-rating-number">
                    {product.rating || 0}
                  </span>

                </div>


                {/* Price */}

                <div className="product-price-row">

                  <span className="product-price">
                    ₹{product.price}
                  </span>

                  {product.oldPrice && (
                    <span className="product-old-price">
                      ₹{product.oldPrice}
                    </span>
                  )}

                </div>


                {/* Buttons */}

                <div className="product-card-actions">

                  <Link
                    to={`/product/${product._id}`}
                    className="product-view-button"
                  >
                    View Details
                  </Link>

                  <Link
                    to={`/product/${product._id}`}
                    className="product-cart-button"
                  >
                    🛒
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}

export default Products;