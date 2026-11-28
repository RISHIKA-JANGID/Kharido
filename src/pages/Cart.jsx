
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    const fetchCart = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/cart/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok) {
          setCart(data);
        } else {
          console.error(
            data.message ||
              "Unable to fetch cart"
          );
        }
      } catch (error) {
        console.error(
          "Error fetching cart:",
          error
        );
      }
    };

    fetchCart();
  }, [userId]);

  const updateQuantity = async (
    productId,
    quantity
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/cart/${userId}/${productId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ quantity })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart(data);
      } else {
        alert(
          data.message ||
            "Unable to update quantity."
        );
      }
    } catch (error) {
      console.error(
        "Error updating quantity:",
        error
      );
    }
  };

  const removeProduct = async (
    productId
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/cart/${userId}/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart(data);
      } else {
        alert(
          data.message ||
            "Unable to remove product."
        );
      }
    } catch (error) {
      console.error(
        "Error removing product:",
        error
      );
    }
  };

  if (!userId) {
    return (
      <div className="cart">
        <div className="empty-cart">
          <h1>Your Cart</h1>

          <p>
            Please login to view your cart.
          </p>

          <button
            onClick={() =>
              navigate("/login")
            }
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (!cart) {
    return (
      <div className="cart-loading">
        <h2>Loading cart...</h2>
      </div>
    );
  }

  if (cart.products.length === 0) {
    return (
      <div className="cart">
        <div className="empty-cart">
          <h1>Your Cart</h1>

          <p>Your cart is empty.</p>

          <button
            onClick={() =>
              navigate("/")
            }
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const total = cart.products.reduce(
    (sum, item) =>
      sum +
      item.productId.price *
        item.quantity,
    0
  );

  const totalItems =
    cart.products.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );

  return (
    <div className="cart">
      <h1>Your Cart</h1>

      <div className="cart-container">
        <div className="cart-products">
          {cart.products.map((item) => (
            <div
              className="cart-item"
              key={item.productId._id}
            >
              <div className="cart-image">
                <img
                  src={
                    item.productId.image
                  }
                  alt={
                    item.productId.name
                  }
                />
              </div>

              <div className="cart-item-info">
                <h2>
                  {item.productId.name}
                </h2>

                <p className="cart-category">
                  {
                    item.productId
                      .category
                  }
                </p>

                <p className="cart-price">
                  ₹
                  {
                    item.productId
                      .price
                  }
                </p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productId._id,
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
                    onClick={() =>
                      updateQuantity(
                        item.productId._id,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <p className="cart-subtotal">
                  Subtotal: ₹
                  {item.productId.price *
                    item.quantity}
                </p>

                <button
                  className="remove-button"
                  onClick={() =>
                    removeProduct(
                      item.productId._id
                    )
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Cart Summary</h2>

          <div className="summary-row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span className="free">
              FREE
            </span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <button
            className="checkout-button"
            onClick={() =>
              navigate("/checkout")
            }
          >
            Proceed to Checkout
          </button>

          <button
            className="continue-shopping"
            onClick={() =>
              navigate("/")
            }
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
