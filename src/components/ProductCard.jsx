
import { Link } from "react-router-dom";
import API_URL from "../config";

function ProductCard({ product }) {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token = localStorage.getItem("token");

  const addToCart = async () => {
    if (!user || !token) {
      alert("Please login first.");
      return;
    }

    if (product.stock <= 0) {
      alert("Product is out of stock.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${user.id}`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify({
            productId: product._id,
            quantity: 1
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to add product to cart"
        );

        return;
      }

      alert(
        "Product added to cart!"
      );

      window.dispatchEvent(
        new Event("cartUpdated")
      );
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      alert(
        "Unable to add product to cart"
      );
    }
  };

  return (
    <div className="product-card">
      <Link
        to={`/products/${product._id}`}
        className="product-card-image"
      >
        <img
          src={product.image}
          alt={product.name}
        />
      </Link>

      <div className="product-card-content">
        <Link
          to={`/products/${product._id}`}
          className="product-card-title"
        >
          {product.name}
        </Link>

        <div className="product-rating">
          ⭐ {product.rating || 0}
        </div>

        <div className="product-price">
          ₹{product.price}

          {product.oldPrice && (
            <span className="old-price">
              ₹{product.oldPrice}
            </span>
          )}

          {product.discount > 0 && (
            <span className="discount">
              {product.discount}% off
            </span>
          )}
        </div>

        {product.stock > 0 ? (
          <p className="product-stock">
            In stock
          </p>
        ) : (
          <p className="product-out-of-stock">
            Out of stock
          </p>
        )}

        <button
          className="add-to-cart-button"
          onClick={addToCart}
          disabled={product.stock <= 0}
        >
          {product.stock > 0
            ? "Add to Cart"
            : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
