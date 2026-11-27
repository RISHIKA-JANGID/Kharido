
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/orders",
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
          data.message ||
            "Unable to fetch orders"
        );
      }
    } catch (error) {
      console.error(
        "Orders error:",
        error
      );
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetchOrders();
    }
  }, []);

  const changeStatus = async (
    orderId,
    status
  ) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to update status"
        );
        return;
      }

      alert(
        "Order status updated"
      );

      fetchOrders();
    } catch (error) {
      console.error(
        "Status update error:",
        error
      );

      alert(
        "Unable to update order status"
      );
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="admin-page">
        <h2>Access Denied</h2>

        <p>
          Admin access is required.
        </p>

        <Link to="/admin">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="admin-orders">
      <div className="admin-page-header">
        <div>
          <h1>Manage Orders</h1>

          <p>
            View and manage customer orders
          </p>
        </div>

        <Link to="/admin">
          Dashboard
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="admin-empty">
          <h2>
            No orders yet
          </h2>
        </div>
      ) : (
        <div className="admin-orders-list">
          {orders.map((order) => (
            <div
              className="admin-order-card"
              key={order._id}
            >
              {/* HEADER */}

              <div className="admin-order-header">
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
                    Total
                  </span>

                  <strong>
                    ₹{order.totalAmount}
                  </strong>
                </div>
              </div>

              <p>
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
              </p>

              {/* PAYMENT */}

              <div className="admin-payment-info">
                <div>
                  <span>
                    Payment Method
                  </span>

                  <strong>
                    {order.paymentMethod ||
                      "Cash on Delivery"}
                  </strong>
                </div>

                <div>
                  <span>
                    Payment Status
                  </span>

                  <strong
                    className={
                      order.paymentStatus ===
                      "Paid"
                        ? "payment-paid"
                        : order.paymentStatus ===
                          "Failed"
                        ? "payment-failed"
                        : "payment-pending"
                    }
                  >
                    {order.paymentStatus ||
                      "Pending"}
                  </strong>
                </div>
              </div>

              {/* PRODUCTS */}

              <div className="admin-order-products">
                {order.products.map(
                  (item) => (
                    <div
                      className="admin-order-product"
                      key={item._id}
                    >
                      <img
                        src={
                          item.productId
                            ?.image
                        }
                        alt={
                          item.productId
                            ?.name ||
                          "Product"
                        }
                      />

                      <div>
                        <h3>
                          {
                            item.productId
                              ?.name
                          }
                        </h3>

                        <p>
                          ₹{item.price} ×{" "}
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

              {/* CUSTOMER + STATUS */}

              <div className="admin-order-bottom">
                <div>
                  <strong>
                    Customer
                  </strong>

                  <p>
                    {
                      order
                        .shippingAddress
                        ?.name
                    }
                  </p>

                  <p>
                    {
                      order
                        .shippingAddress
                        ?.phone
                    }
                  </p>

                  <p>
                    {
                      order
                        .shippingAddress
                        ?.address
                    }
                  </p>

                  <p>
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
                    }
                  </p>

                  <p>
                    Pincode:{" "}
                    {
                      order
                        .shippingAddress
                        ?.pincode
                    }
                  </p>
                </div>

                <div>
                  <strong>
                    Order Status
                  </strong>

                  <select
                    value={
                      order.status
                    }
                    onChange={(event) =>
                      changeStatus(
                        order._id,
                        event.target.value
                      )
                    }
                  >
                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Shipped">
                      Shipped
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
