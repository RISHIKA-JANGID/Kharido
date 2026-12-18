import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config";

function Cart() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const fetchCart = async () => {
    if (!userId) {
      setCart({ products: [] });
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/cart/${userId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch cart"
        );
      }

      setCart(data);
    } catch (error) {
      console.error(
        "Error fetching cart:",
        error
      );

      setCart({ products: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [userId]);

  const updateQuantity = async (
    productId,
    quantity
  ) => {
    if (quantity < 1) return;

    try {
      setUpdating(true);

      const response = await fetch(
        `${API_URL}/api/cart/${userId}/${productId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            quantity
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to update quantity"
        );
        return;
      }

      setCart(data);
    } catch (error) {
      console.error(
        "Error updating quantity:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const removeProduct = async (productId) => {
    try {
      setUpdating(true);

      const response = await fetch(
        `${API_URL}/api/cart/${userId}/${productId}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to remove product"
        );
        return;
      }

      setCart(data);
    } catch (error) {
      console.error(
        "Error removing product:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <main className="cart-page-loading">
        <div className="loading-spinner"></div>
        <p>Loading your cart...</p>
      </main>
    );
  }

  if (!userId) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            🔐
          </div>

          <h1>
            Please Login
          </h1>

          <p>
            Login to view and manage your
            shopping cart.
          </p>

          <button
            className="cart-shop-button"
            onClick={() => navigate("/login")}
          >
            Login to Continue →
          </button>
        </div>
      </main>
    );
  }

  const cartProducts = cart?.products || [];

  const totalItems = cartProducts.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const subtotal = cartProducts.reduce(
    (total, item) =>
      total +
      item.productId.price *
        item.quantity,
    0
  );

  const deliveryCharge =
    subtotal >= 999 || subtotal === 0
      ? 0
      : 49;

  const total =
    subtotal + deliveryCharge;

  if (cartProducts.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            🛒
          </div>

          <h1>
            Your cart is empty
          </h1>

          <p>
            Looks like you haven't added
            anything to your cart yet.
          </p>

          <Link
            to="/products"
            className="cart-shop-button"
          >
            Start Shopping →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="cart-page-header">

        <div>
          <span className="cart-page-label">
            SHOPPING CART
          </span>

          <h1>
            Your Cart
          </h1>

          <p>
            {totalItems}{" "}
            {totalItems === 1
              ? "item"
              : "items"}{" "}
            in your cart
          </p>
        </div>

        <Link
          to="/products"
          className="continue-shopping-button"
        >
          ← Continue Shopping
        </Link>

      </div>

      <div className="cart-layout">

        <div className="cart-products">

          {cartProducts.map((item) => {
            const product =
              item.productId;

            const itemTotal =
              product.price *
              item.quantity;

            return (
              <div
                className="cart-product"
                key={product._id}
              >

                <Link
                  to={`/product/${product._id}`}
                  className="cart-product-image"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </Link>

                <div className="cart-product-details">

                  <span className="cart-product-category">
                    {product.category}
                  </span>

                  <Link
                    to={`/product/${product._id}`}
                    className="cart-product-name"
                  >
                    {product.name}
                  </Link>

                  <div className="cart-product-rating">

                    <span>
                      {"★".repeat(
                        Math.round(
                          product.rating || 0
                        )
                      )}
                    </span>

                    <small>
                      {product.rating || 0}
                    </small>

                  </div>

                  <div className="cart-product-price">

                    <strong>
                      ₹{product.price}
                    </strong>

                    {product.oldPrice && (
                      <del>
                        ₹{product.oldPrice}
                      </del>
                    )}

                  </div>

                  <div className="cart-product-bottom">

                    <div className="quantity-control">

                      <button
                        disabled={
                          updating ||
                          item.quantity <= 1
                        }
                        onClick={() =>
                          updateQuantity(
                            product._id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        disabled={updating}
                        onClick={() =>
                          updateQuantity(
                            product._id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-cart-item"
                      disabled={updating}
                      onClick={() =>
                        removeProduct(
                          product._id
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

                <div className="cart-product-total">

                  <span>
                    Subtotal
                  </span>

                  <strong>
                    ₹{itemTotal}
                  </strong>

                </div>

              </div>
            );
          })}

        </div>

        <aside className="cart-summary">

          <h2>
            Order Summary
          </h2>

          <div className="cart-summary-row">

            <span>
              Items ({totalItems})
            </span>

            <span>
              ₹{subtotal}
            </span>

          </div>

          <div className="cart-summary-row">

            <span>
              Delivery
            </span>

            <span>
              {deliveryCharge === 0
                ? "FREE"
                : `₹${deliveryCharge}`}
            </span>

          </div>

          {deliveryCharge === 0 &&
            subtotal > 0 && (
              <div className="free-delivery-message">
                🎉 You get FREE delivery!
              </div>
            )}

          {deliveryCharge > 0 && (
            <div className="delivery-message">
              Add ₹{999 - subtotal} more
              for FREE delivery
            </div>
          )}

          <div className="cart-summary-divider"></div>

          <div className="cart-total-row">

            <span>
              Total
            </span>

            <strong>
              ₹{total}
            </strong>

          </div>

          <button
            className="checkout-button"
            onClick={() =>
              navigate("/checkout")
            }
          >
            Proceed to Checkout
            <span>→</span>
          </button>

          <div className="cart-secure">

            <span>🔒</span>

            <div>
              <strong>
                Secure Checkout
              </strong>

              <small>
                Your information is protected
              </small>
            </div>

          </div>

        </aside>

      </div>

    </main>
  );
}

export default Cart;