import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config";

function Orders() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;
  const token = localStorage.getItem("token");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userId || !token) {
        setLoading(false);
        return;
      }

      try {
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

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to fetch orders"
          );
        }

        setOrders(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Error fetching orders:",
          error
        );

        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId, token]);

  if (loading) {
    return (
      <main className="cart-page-loading">

        <div className="loading-spinner"></div>

        <p>
          Loading your orders...
        </p>

      </main>
    );
  }

  if (!userId || !token) {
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
            Login to view your orders.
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

  if (orders.length === 0) {
    return (
      <main className="orders-page">

        <div className="orders-header">

          <div>
            <span className="orders-label">
              KHARIDO
            </span>

            <h1>
              My Orders
            </h1>

            <p>
              Track and manage your
              purchases.
            </p>
          </div>

        </div>

        <div className="orders-empty">

          <div>
            📦
          </div>

          <h2>
            No orders yet
          </h2>

          <p>
            You haven't placed any
            orders yet.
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
    <main className="orders-page">

      <div className="orders-header">

        <div>

          <span className="orders-label">
            KHARIDO
          </span>

          <h1>
            My Orders
          </h1>

          <p>
            Track and manage your
            purchases.
          </p>

        </div>

        <Link
          to="/products"
          className="continue-shopping-button"
        >
          Continue Shopping →
        </Link>

      </div>

      <div className="orders-list">

        {orders.map((order) => {

          const orderDate =
            new Date(
              order.createdAt
            ).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
                year: "numeric"
              }
            );

          return (
            <div
              className="order-card"
              key={order._id}
            >

              <div className="order-card-header">

                <div>

                  <span>
                    Order ID
                  </span>

                  <strong>
                    #{order._id.slice(-8)}
                  </strong>

                </div>

                <div>

                  <span>
                    Order Date
                  </span>

                  <strong>
                    {orderDate}
                  </strong>

                </div>

                <div>

                  <span>
                    Status
                  </span>

                  <strong
                    className={`order-status ${order.status
                      ?.toLowerCase()
                      .replace(
                        /\s+/g,
                        "-"
                      )}`}
                  >
                    {order.status}
                  </strong>

                </div>

              </div>

              <div className="order-products">

                {order.products?.map(
                  (item, index) => {

                    const product =
                      item.productId;

                    return (
                      <div
                        className="order-product"
                        key={
                          product?._id ||
                          index
                        }
                      >

                        {product?.image && (
                          <img
                            src={
                              product.image
                            }
                            alt={
                              product.name
                            }
                          />
                        )}

                        <div className="order-product-info">

                          <strong>
                            {product?.name ||
                              "Product"}
                          </strong>

                          <span>
                            Qty:{" "}
                            {item.quantity}
                          </span>

                          <span>
                            Price: ₹
                            {item.price}
                          </span>

                        </div>

                        <strong>
                          ₹
                          {item.price *
                            item.quantity}
                        </strong>

                      </div>
                    );
                  }
                )}

              </div>

              <div className="order-card-footer">

                <div>

                  <span>
                    Payment
                  </span>

                  <strong>
                    {order.paymentMethod}
                  </strong>

                </div>

                <div>

                  <span>
                    Payment Status
                  </span>

                  <strong>
                    {order.paymentStatus}
                  </strong>

                </div>

                <div className="order-total">

                  <span>
                    Total
                  </span>

                  <strong>
                    ₹{order.totalAmount}
                  </strong>

                </div>

              </div>

              <div className="order-delivery">

                <strong>
                  Delivery Address
                </strong>

                <p>
                  {order.shippingAddress?.name}
                  <br />

                  {order.shippingAddress?.address}
                  <br />

                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state}{" "}
                  -{" "}
                  {order.shippingAddress?.pincode}
                  <br />

                  Phone:{" "}
                  {order.shippingAddress?.phone}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </main>
  );
}

export default Orders;