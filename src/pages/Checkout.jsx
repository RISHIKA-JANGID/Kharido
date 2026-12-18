import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config";

function Checkout() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;
  const token = localStorage.getItem("token");

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] =
    useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/cart/${userId}`
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to fetch cart"
          );
        }

        setCart(data);
      } catch (error) {
        console.error(
          "Checkout cart error:",
          error
        );

        setCart({
          products: []
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [userId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!userId || !token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (
      !/^\d{10}$/.test(form.phone)
    ) {
      alert(
        "Please enter a valid 10-digit phone number."
      );
      return;
    }

    if (
      !/^\d{6}$/.test(form.pincode)
    ) {
      alert(
        "Please enter a valid 6-digit pincode."
      );
      return;
    }

    const cartProducts =
      cart?.products || [];

    if (cartProducts.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    try {
      setPlacingOrder(true);

      const products =
        cartProducts.map((item) => ({
          productId:
            item.productId._id,
          quantity:
            item.quantity
        }));

      const response = await fetch(
        `${API_URL}/api/orders`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${token}`
          },

          body: JSON.stringify({
            userId,
            products,
            paymentMethod:
              "Cash on Delivery",
            shippingAddress: form
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to place order"
        );
        return;
      }

      alert(
        "Order placed successfully!"
      );

      navigate("/orders");
    } catch (error) {
      console.error(
        "Place order error:",
        error
      );

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <main className="checkout-loading">
        <div className="loading-spinner"></div>
        <p>
          Loading checkout...
        </p>
      </main>
    );
  }

  if (!userId || !token) {
    return (
      <main className="checkout-page">

        <div className="cart-empty">

          <div className="cart-empty-icon">
            🔐
          </div>

          <h1>
            Please Login
          </h1>

          <p>
            You need to login before
            placing an order.
          </p>

          <button
            className="cart-shop-button"
            onClick={() =>
              navigate("/login")
            }
          >
            Login to Continue →
          </button>

        </div>

      </main>
    );
  }

  const cartProducts =
    cart?.products || [];

  if (cartProducts.length === 0) {
    return (
      <main className="checkout-page">

        <div className="cart-empty">

          <div className="cart-empty-icon">
            🛒
          </div>

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Add some products before
            proceeding to checkout.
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

  const subtotal =
    cartProducts.reduce(
      (total, item) =>
        total +
        item.productId.price *
          item.quantity,
      0
    );

  const deliveryCharge =
    subtotal >= 999
      ? 0
      : 49;

  const total =
    subtotal + deliveryCharge;

  return (
    <main className="checkout-page">

      <div className="checkout-header">

        <div>
          <span className="checkout-label">
            KHARIDO CHECKOUT
          </span>

          <h1>
            Secure Checkout
          </h1>

          <p>
            Complete your details to
            place your order.
          </p>
        </div>

        <Link to="/cart">
          ← Back to Cart
        </Link>

      </div>

      <form
        className="checkout-layout"
        onSubmit={handlePlaceOrder}
      >

        <div className="checkout-left">

          <section className="checkout-section">

            <div className="checkout-section-header">
              <span>1</span>

              <div>
                <h2>
                  Delivery Address
                </h2>

                <p>
                  Where should we deliver
                  your order?
                </p>
              </div>
            </div>

            <div className="checkout-form">

              <div className="checkout-form-row">

                <div className="checkout-field">

                  <label htmlFor="name">
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />

                </div>

                <div className="checkout-field">

                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    required
                  />

                </div>

              </div>

              <div className="checkout-field">

                <label htmlFor="address">
                  Address
                </label>

                <textarea
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House no., street, area..."
                  rows="3"
                  required
                ></textarea>

              </div>

              <div className="checkout-form-row">

                <div className="checkout-field">

                  <label htmlFor="city">
                    City
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                  />

                </div>

                <div className="checkout-field">

                  <label htmlFor="state">
                    State
                  </label>

                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    required
                  />

                </div>

                <div className="checkout-field">

                  <label htmlFor="pincode">
                    Pincode
                  </label>

                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength="6"
                    required
                  />

                </div>

              </div>

            </div>

          </section>

          <section className="checkout-section">

            <div className="checkout-section-header">

              <span>2</span>

              <div>
                <h2>
                  Payment Method
                </h2>

                <p>
                  Select your preferred
                  payment method.
                </p>
              </div>

            </div>

            <div className="payment-option">

              <input
                type="radio"
                checked
                readOnly
              />

              <div>
                <strong>
                  Cash on Delivery
                </strong>

                <small>
                  Pay when your order
                  arrives.
                </small>
              </div>

            </div>

            <div className="checkout-security">

              <span>🔒</span>

              <div>
                <strong>
                  Secure & Safe
                </strong>

                <small>
                  Your personal information
                  is protected.
                </small>
              </div>

            </div>

          </section>

        </div>

        <aside className="checkout-summary">

          <h2>
            Order Summary
          </h2>

          <div className="checkout-items">

            {cartProducts.map(
              (item) => (
                <div
                  className="checkout-item"
                  key={
                    item.productId._id
                  }
                >

                  <img
                    src={
                      item.productId.image
                    }
                    alt={
                      item.productId.name
                    }
                  />

                  <div>

                    <strong>
                      {item.productId.name}
                    </strong>

                    <small>
                      Qty: {item.quantity}
                    </small>

                  </div>

                  <span>
                    ₹
                    {item.productId.price *
                      item.quantity}
                  </span>

                </div>
              )
            )}

          </div>

          <div className="cart-summary-row">

            <span>
              Subtotal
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

          <div className="cart-summary-divider"></div>

          <div className="checkout-total">

            <span>
              Total
            </span>

            <strong>
              ₹{total}
            </strong>

          </div>

          <button
            type="submit"
            className="place-order-button"
            disabled={placingOrder}
          >
            {placingOrder
              ? "Placing Order..."
              : "Place Order →"}
          </button>

          <p>
            By placing your order,
            you agree to Kharido's
            terms and conditions.
          </p>

        </aside>

      </form>

    </main>
  );
}

export default Checkout;