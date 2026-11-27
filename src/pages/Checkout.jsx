
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;

  const [cart, setCart] = useState(null);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (!userId) return;

    const fetchCart = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/cart/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data =
          await response.json();

        if (response.ok) {
          setCart(data);
        } else {
          alert(
            data.message ||
              "Unable to load cart."
          );
        }
      } catch (error) {
        console.error(
          "Checkout cart error:",
          error
        );
      }
    };

    fetchCart();
  }, [userId]);

  const handleChange = (event) => {
    setAddress({
      ...address,
      [event.target.name]:
        event.target.value
    });
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    if (!userId) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (
      !cart ||
      !cart.products ||
      cart.products.length === 0
    ) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (
      !/^\d{10}$/.test(
        address.phone
      )
    ) {
      alert(
        "Please enter a valid 10-digit phone number."
      );
      return;
    }

    if (
      !/^\d{6}$/.test(
        address.pincode
      )
    ) {
      alert(
        "Please enter a valid 6-digit pincode."
      );
      return;
    }

    try {
      setLoading(true);

      const token =
        localStorage.getItem("token");

      const products =
        cart.products.map(
          (item) => ({
            productId:
              item.productId._id,
            quantity:
              item.quantity
          })
        );

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            userId,
            products,
            paymentMethod,
            paymentStatus:
              paymentMethod ===
              "Cash on Delivery"
                ? "Pending"
                : "Paid",
            shippingAddress:
              address
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to place order."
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
        "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!userId) {
    return (
      <div className="checkout">
        <h1>Checkout</h1>

        <p>
          Please login to continue.
        </p>

        <button
          onClick={() =>
            navigate("/login")
          }
        >
          Login
        </button>
      </div>
    );
  }

  if (!cart) {
    return (
      <div className="checkout-loading">
        <h2>Loading checkout...</h2>
      </div>
    );
  }

  if (cart.products.length === 0) {
    return (
      <div className="checkout">
        <h1>Checkout</h1>

        <p>
          Your cart is empty.
        </p>

        <button
          onClick={() =>
            navigate("/")
          }
        >
          Continue Shopping
        </button>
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

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <form
        className="checkout-container"
        onSubmit={placeOrder}
      >
        <div className="checkout-form">
          <h2>Shipping Address</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={address.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="10-digit Phone Number"
            value={address.phone}
            onChange={handleChange}
            maxLength="10"
            required
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={address.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={address.state}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="pincode"
            placeholder="6-digit Pincode"
            value={address.pincode}
            onChange={handleChange}
            maxLength="6"
            required
          />

          <h2 className="payment-heading">
            Payment Method
          </h2>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={
                paymentMethod ===
                "Cash on Delivery"
              }
              onChange={(event) =>
                setPaymentMethod(
                  event.target.value
                )
              }
            />

            Cash on Delivery
          </label>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Card / UPI"
              checked={
                paymentMethod ===
                "Card / UPI"
              }
              onChange={(event) =>
                setPaymentMethod(
                  event.target.value
                )
              }
            />

            Card / UPI
          </label>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.products.map(
            (item) => (
              <div
                className="checkout-item"
                key={
                  item.productId._id
                }
              >
                <span>
                  {item.productId.name} ×{" "}
                  {item.quantity}
                </span>

                <span>
                  ₹
                  {item.productId.price *
                    item.quantity}
                </span>
              </div>
            )
          )}

          <hr />

          <div className="checkout-total">
            <span>Total</span>
            <strong>
              ₹{total}
            </strong>
          </div>

          <button
            type="submit"
            className="place-order-button"
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
