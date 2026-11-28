
import API_URL from "../config";
import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`${API_URL}/api/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((error) => {
        console.error(
          "Error fetching product:",
          error
        );
      });
  }, [id]);

  const addToCart = async () => {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const token =
      localStorage.getItem("token");

    if (!user || !token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            productId: product._id,
            quantity
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to add product."
        );
        return;
      }

      alert("Product added to cart!");
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      alert(
        "Unable to connect to server."
      );
    }
  };

  const buyNow = async () => {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const token =
      localStorage.getItem("token");

    if (!user || !token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            productId: product._id,
            quantity
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to continue."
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
        "Unable to connect to server."
      );
    }
  };

  if (!product) {
    return (
      <div className="product-loading">
        <h2>Loading product...</h2>
      </div>
    );
  }

  if (product.message) {
    return (
      <div className="product-loading">
        <h2>Product not found</h2>

        <Link to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  const totalPrice =
    product.price * quantity;

  return (
    <div className="product-details">
      <div className="details-image">
        <img
          src={product.image}
          alt={product.name}
        />

        {product.discount > 0 && (
          <span className="details-discount">
            {product.discount}% OFF
          </span>
        )}
      </div>

      <div className="details-info">
        <p className="product-category">
          {product.category}
        </p>

        <h1>{product.name}</h1>

        <div className="details-rating">
          ⭐ {product.rating || 0}
        </div>

        <div className="details-price">
          <strong>
            ₹{product.price}
          </strong>

          {product.oldPrice && (
            <span>
              ₹{product.oldPrice}
            </span>
          )}
        </div>

        {product.discount > 0 && (
          <p className="details-save">
            You save {product.discount}%
          </p>
        )}

        <p className="product-description">
          {product.description}
        </p>

        <p
          className={
            product.stock > 0
              ? "product-stock available"
              : "product-stock unavailable"
          }
        >
          {product.stock > 0
            ? `${product.stock} items available`
            : "Out of stock"}
        </p>

        {product.stock > 0 && (
          <>
            <div className="details-quantity">
              <span>Quantity:</span>

              <button
                onClick={() =>
                  setQuantity(
                    Math.max(
                      1,
                      quantity - 1
                    )
                  )
                }
              >
                −
              </button>

              <strong>
                {quantity}
              </strong>

              <button
                onClick={() =>
                  setQuantity(
                    Math.min(
                      product.stock,
                      quantity + 1
                    )
                  )
                }
              >
                +
              </button>
            </div>

            <p className="details-total">
              Total: ₹{totalPrice}
            </p>

            <div className="product-buttons">
              <button
                onClick={addToCart}
              >
                Add to Cart
              </button>

              <button
                onClick={buyNow}
              >
                Buy Now
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
