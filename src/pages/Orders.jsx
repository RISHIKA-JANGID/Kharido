
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      return;
    }

    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/orders/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok) {
          setOrders(data);
        } else {
          console.error(
            data.message || "Unable to fetch orders"
          );
        }
      } catch (error) {
        console.error(
          "Orders error:",
          error
        );
      }
    };

    fetchOrders();

    const interval = setInterval(
      fetchOrders,
      5000
    );

    return () => clearInterval(interval);
  }, [userId]);

  if (!userId) {
    return (
      <div className="orders">
        <div className="orders-message">
          <h1>My Orders</h1>

          <p>
            Please login to view your orders.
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

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="orders-message">
          <h1>My Orders</h1>

          <p>
            You have no orders yet.
          </p>

          <button
            onClick={() =>
              navigate("/")
            }
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <h1>My Orders</h1>

      <div className="orders-container">
        {orders.map((order) => (
          <div
            className="order-card"
            key={order._id}
          >
            <div className="order-header">
              <div>
                <span>
                  Order ID
                </span>

                <strong>
                  {order._id}
                </strong>
              </div>

              <div>
                <span>
                  Status
                </span>

                <strong
                  className={`order-status ${order.status
                    ?.toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {order.status}
                </strong>
              </div>
            </div>

            <div className="order-date">
              Ordered on{" "}
              {new Date(
                order.createdAt
              ).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                }
              )}
            </div>

            {/* ORDER TRACKING */}

            <div className="order-tracking">
              <div
                className={
                  order.status ===
                    "Cancelled"
                    ? "tracking-step cancelled"
                    : `tracking-step ${
                        [
                          "Confirmed",
                          "Shipped",
                          "Delivered"
                        ].includes(
                          order.status
                        )
                          ? "completed"
                          : "active"
                      }`
                }
              >
                <span>1</span>
                <p>Pending</p>
              </div>

              <div
                className={
                  order.status ===
                    "Cancelled"
                    ? "tracking-step cancelled"
                    : `tracking-step ${
                        [
                          "Confirmed",
                          "Shipped",
                          "Delivered"
                        ].includes(
                          order.status
                        )
                          ? "completed"
                          : ""
                      }`
                }
              >
                <span>2</span>
                <p>Confirmed</p>
              </div>

              <div
                className={
                  order.status ===
                    "Cancelled"
                    ? "tracking-step cancelled"
                    : `tracking-step ${
                        [
                          "Shipped",
                          "Delivered"
                        ].includes(
                          order.status
                        )
                          ? "completed"
                          : ""
                      }`
                }
              >
                <span>3</span>
                <p>Shipped</p>
              </div>

              <div
                className={
                  order.status ===
                    "Delivered"
                    ? "tracking-step completed"
                    : order.status ===
                      "Cancelled"
                    ? "tracking-step cancelled"
                    : "tracking-step"
                }
              >
                <span>4</span>
                <p>Delivered</p>
              </div>
            </div>

            {order.status ===
              "Cancelled" && (
              <div className="cancelled-order">
                ❌ This order has been
                cancelled.
              </div>
            )}

            {/* PRODUCTS */}

            <div className="order-products">
              {order.products.map(
                (item) => (
                  <div
                    className="order-product"
                    key={item._id}
                  >
                    <div className="order-product-image">
                      <img
                        src={
                          item.productId
                            ?.image
                        }
                        alt={
                          item.productId
                            ?.name
                        }
                      />
                    </div>

                    <div className="order-product-info">
                      <h3>
                        {
                          item.productId
                            ?.name
                        }
                      </h3>

                      <p>
                        Category:{" "}
                        {
                          item.productId
                            ?.category
                        }
                      </p>

                      <p>
                        Price: ₹
                        {item.price}
                      </p>

                      <p>
                        Quantity:{" "}
                        {item.quantity}
                      </p>

                      <strong>
                        Subtotal: ₹
                        {item.price *
                          item.quantity}
                      </strong>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ORDER FOOTER */}

            <div className="order-footer">
              <div>
                <span>
                  Total Amount
                </span>

                <strong>
                  ₹{order.totalAmount}
                </strong>
              </div>

              <div>
                <span>
                  Delivery Address
                </span>

                <p>
                  {
                    order
                      .shippingAddress
                      ?.name
                  }
                  ,{" "}
                  {
                    order
                      .shippingAddress
                      ?.address
                  }
                  ,{" "}
                  {
                    order
                      .shippingAddress
                      ?.city
                  }
                  ,{" "}
                  {
                    order
                      .shippingAddress
                      ?.state
                  }{" "}
                  -{" "}
                  {
                    order
                      .shippingAddress
                      ?.pincode
                  }
                </p>

                <p>
                  Phone:{" "}
                  {
                    order
                      .shippingAddress
                      ?.phone
                  }
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
