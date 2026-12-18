import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load orders"
        );
      }

      setOrders(data);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update status"
        );
      }

      fetchOrders();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status-delivered";

      case "Shipped":
        return "status-shipped";

      case "Confirmed":
        return "status-confirmed";

      case "Cancelled":
        return "status-cancelled";

      default:
        return "status-pending";
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-container">

        {/* Header */}
        <div className="admin-topbar">
          <div>

            <Link
              to="/admin"
              className="admin-back-link"
            >
              ← Dashboard
            </Link>

            <span className="admin-eyebrow">
              STORE MANAGEMENT
            </span>

            <h1>Manage Orders</h1>

            <p>
              View customer orders and update their status.
            </p>

          </div>

          <button
            className="admin-secondary-button"
            onClick={fetchOrders}
          >
            ↻ Refresh
          </button>

        </div>

        {/* Summary */}
        <div className="orders-summary">

          <div className="orders-summary-card">
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
          </div>

          <div className="orders-summary-card">
            <span>Pending</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "Pending"
                ).length
              }
            </strong>
          </div>

          <div className="orders-summary-card">
            <span>Shipped</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "Shipped"
                ).length
              }
            </strong>
          </div>

          <div className="orders-summary-card">
            <span>Delivered</span>
            <strong>
              {
                orders.filter(
                  (order) =>
                    order.status === "Delivered"
                ).length
              }
            </strong>
          </div>

        </div>

        {/* Orders */}
        <div className="admin-orders-container">

          {error ? (
            <div className="admin-empty">
              <h3>Unable to load orders</h3>
              <p>{error}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="admin-empty">
              <div>📦</div>
              <h3>No Orders Yet</h3>
              <p>
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => (

              <div
                className="admin-order-card"
                key={order._id}
              >

                {/* Order Header */}
                <div className="admin-order-header">

                  <div>
                    <span className="admin-order-label">
                      ORDER ID
                    </span>

                    <strong>
                      #{order._id.slice(-10).toUpperCase()}
                    </strong>

                    <small>
                      {new Date(
                        order.createdAt
                      ).toLocaleString("en-IN")}
                    </small>
                  </div>

                  <span
                    className={`admin-order-status ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* Order Content */}
                <div className="admin-order-content">

                  {/* Customer */}
                  <div className="admin-order-section">

                    <span className="admin-order-section-title">
                      CUSTOMER
                    </span>

                    <p>
                      {order.shippingAddress?.name ||
                        "Customer"}
                    </p>

                    <small>
                      {order.shippingAddress?.phone ||
                        "No phone"}
                    </small>

                  </div>

                  {/* Address */}
                  <div className="admin-order-section">

                    <span className="admin-order-section-title">
                      DELIVERY ADDRESS
                    </span>

                    <p>
                      {order.shippingAddress?.address ||
                        "Address unavailable"}
                    </p>

                    <small>
                      {order.shippingAddress?.city},{" "}
                      {order.shippingAddress?.state}{" "}
                      -{" "}
                      {order.shippingAddress?.pincode}
                    </small>

                  </div>

                  {/* Payment */}
                  <div className="admin-order-section">

                    <span className="admin-order-section-title">
                      PAYMENT
                    </span>

                    <p>
                      {order.paymentMethod ||
                        "Cash on Delivery"}
                    </p>

                    <small>
                      Payment method
                    </small>

                  </div>

                </div>

                {/* Products */}
                <div className="admin-order-products">

                  <span className="admin-order-section-title">
                    ORDER ITEMS
                  </span>

                  {order.products?.map(
                    (item, index) => {

                      const product =
                        item.productId;

                      return (
                        <div
                          className="admin-order-product"
                          key={index}
                        >

                          <div className="admin-order-product-image">

                            <img
                              src={
                                product?.image ||
                                "https://via.placeholder.com/60"
                              }
                              alt={
                                product?.name ||
                                "Product"
                              }
                            />

                          </div>

                          <div className="admin-order-product-info">

                            <strong>
                              {product?.name ||
                                "Product unavailable"}
                            </strong>

                            <span>
                              Quantity:{" "}
                              {item.quantity}
                            </span>

                          </div>

                          <strong>
                            ₹
                            {Number(
                              product?.price || 0
                            ).toLocaleString("en-IN")}
                          </strong>

                        </div>
                      );
                    }
                  )}

                </div>

                {/* Footer */}
                <div className="admin-order-footer">

                  <div>
                    <span>
                      Total Amount
                    </span>

                    <strong>
                      ₹
                      {Number(
                        order.totalAmount || 0
                      ).toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="admin-status-control">

                    <label>
                      Update Status
                    </label>

                    <select
                      value={
                        order.status || "Pending"
                      }
                      onChange={(e) =>
                        updateStatus(
                          order._id,
                          e.target.value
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

            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminOrders;