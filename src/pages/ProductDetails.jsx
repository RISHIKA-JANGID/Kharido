import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API_URL from "../config";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/products/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Product not found"
          );
        }

        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) {
      return;
    }

    // Check login
    if (!userId) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      setAddingToCart(true);

      const response = await fetch(
        `${API_URL}/api/cart/${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            productId: product._id,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to add product to cart"
        );
        return;
      }

      alert("Product added to cart!");
    } catch (error) {
      console.error(
        "Error adding to cart:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!product) {
      return;
    }

    // Check login
    if (!userId) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            productId: product._id,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to continue"
        );
        return;
      }

      navigate("/checkout");
    } catch (error) {
      console.error(
        "Buy now error:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    }
  };

  if (loading) {
    return (
      <div className="product-details-loading">
        <div className="loading-spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <div>😕</div>

        <h2>
          Product not found
        </h2>

        <p>
          Sorry, we couldn't find the product
          you're looking for.
        </p>

        <Link to="/products">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <main className="product-details-page">

      <div className="product-breadcrumb">

        <Link to="/">
          Home
        </Link>

        <span>›</span>

        <Link to="/products">
          Products
        </Link>

        <span>›</span>

        <span>
          {product.category}
        </span>

      </div>

      <div className="product-details">

        <div className="product-details-image">

          {product.discount > 0 && (
            <span className="product-details-discount">
              {product.discount}% OFF
            </span>
          )}

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="product-details-info">

          <span className="product-details-category">
            {product.category}
          </span>

          <h1>
            {product.name}
          </h1>

          <div className="product-details-rating">

            <span>
              {"★".repeat(
                Math.round(product.rating || 0)
              )}
            </span>

            <strong>
              {product.rating || 0}
            </strong>

            <span>
              Customer Rating
            </span>

          </div>

          <div className="product-details-divider"></div>

          <div className="product-details-price">

            <span>
              ₹{product.price}
            </span>

            {product.oldPrice && (
              <del>
                ₹{product.oldPrice}
              </del>
            )}

            {product.discount > 0 && (
              <strong>
                {product.discount}% off
              </strong>
            )}

          </div>

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="product-details-stock">

            {product.stock > 0 ? (
              <>
                <span className="stock-dot"></span>

                In Stock

                <small>
                  ({product.stock} available)
                </small>
              </>
            ) : (
              <span className="out-of-stock">
                Out of Stock
              </span>
            )}

          </div>

          <div className="product-details-features">

            <div>
              <span>🚚</span>

              <div>
                <strong>
                  Fast Delivery
                </strong>

                <small>
                  Quick delivery to your doorstep
                </small>
              </div>
            </div>

            <div>
              <span>🔒</span>

              <div>
                <strong>
                  Secure Payment
                </strong>

                <small>
                  Your payment is protected
                </small>
              </div>
            </div>

            <div>
              <span>↩️</span>

              <div>
                <strong>
                  Easy Returns
                </strong>

                <small>
                  Hassle-free return policy
                </small>
              </div>
            </div>

          </div>

          <div className="product-details-buttons">

            <button
              className="product-add-cart"
              onClick={handleAddToCart}
              disabled={
                addingToCart ||
                product.stock <= 0
              }
            >
              {addingToCart
                ? "Adding..."
                : "🛒 Add to Cart"}
            </button>

            <button
              className="product-buy-now"
              onClick={handleBuyNow}
              disabled={
                product.stock <= 0
              }
            >
              Buy Now
            </button>

          </div>

          <Link
            to="/products"
            className="continue-shopping"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>

    </main>
  );
}

export default ProductDetails;