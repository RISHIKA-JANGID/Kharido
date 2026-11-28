
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function Orders() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;

  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchOrders = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/orders/${userId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const data =
        await response.json();

      if (response.ok) {
        setOrders(data);
      } else {
        console.error(
          data.message ||
            "Unable to fetch orders."
        );
      }
    } catch (error) {
      console.error(
        "Orders error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    const interval =
      setInterval(() => {
        fetchOrders();
      }, 5000);

    return () =>
      clearInterval(interval);
  }, [userId]);

  if (!userId) {
    return (
      <div className="orders">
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
    );
  }

  if (loading) {
    return (
      <div className="orders-loading">
        <h2>Loading orders...</h2>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders">
        <h1>My Orders</h1>

        <div className="empty-orders">
          <h2>No orders yet</h2>

          <p>
            Your placed orders will
            appear here.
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

  const steps = [
    "Pending",
    "Confirmed",
    "Shipped",
    "Delivered"
  ];

  return (
    <div className="orders">
      <h1>My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => {
          const currentStep =
            steps.indexOf(
              order.status
            );

          return (
            <div
              className="order-card"
              key={order._id}
            >
              <div className="order-header">
                <div>
                  <h2>
                    Order #
                    {order._id.slice(-8)}
                  </h2>

                  <p>
                    {new Date(
                      order.createdAt
                    ).toLocaleString()}
                  </p>
                </div>

                <strong>
                  ₹{order.totalAmount}
                </strong>
              </div>

              <div className="order-status">
                {order.status ===
                "Cancelled" ? (
                  <div className="cancelled-status">
                    ❌ Order Cancelled
                  </div>
                ) : (
                  <div className="tracking">
                    {steps.map(
                      (step, index) => (
                        <div
                          className={
                            index <=
                            currentStep
                              ? "tracking-step active"
                              : "tracking-step"
                          }
                          key={step}
                        >
                          <div className="tracking-circle">
                            {index <=
                            currentStep
                              ? "✓"
                              : index + 1}
                          </div>

                          <span>
                            {step}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="order-payment">
                <p>
                  <strong>
                    Payment:
                  </strong>{" "}
                  {
                    order.paymentMethod
                  }
                </p>

                <p>
                  <strong>
                    Payment Status:
                  </strong>{" "}
                  {
                    order.paymentStatus
                  }
                </p>
              </div>

              <div className="order-products">
                {order.products.map(
                  (item) => (
                    <div
                      className="order-product"
                      key={
                        item.productId?._id
                      }
                    >
                      {item.productId && (
                        <>
                          <img
                            src={
                              item
                                .productId
                                .image
                            }
                            alt={
                              item
                                .productId
                                .name
                            }
                          />

                          <div>
                            <h3>
                              {
                                item
                                  .productId
                                  .name
                              }
                            </h3>

                            <p>
                              Quantity:{" "}
                              {
                                item.quantity
                              }
                            </p>

                            <p>
                              ₹
                              {
                                item.price
                              }
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  )
                )}
              </div>

              {order.shippingAddress && (
                <div className="order-address">
                  <h3>
                    Delivery Address
                  </h3>

                  <p>
                    {
                      order
                        .shippingAddress
                        .name
                    }
                  </p>

                  <p>
                    {
                      order
                        .shippingAddress
                        .address
                  }
                  </p>

                  <p>
                    {
                      order
                        .shippingAddress
                        .city
                    }
                    ,{" "}
                    {
                      order
                        .shippingAddress
                        .state
                    }{" "}
                    -{" "}
                    {
                      order
                        .shippingAddress
                        .pincode
                    }
                  </p>

                  <p>
                    Phone:{" "}
                    {
                      order
                        .shippingAddress
                        .phone
                    }
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Orders;
