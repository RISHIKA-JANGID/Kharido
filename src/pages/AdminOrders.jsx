
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token =
    localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/orders`,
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
  }, [user?.role]);

  const updateOrderStatus = async (
    orderId,
    status
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`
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
            "Unable to update order"
        );
        return;
      }

      alert(
        "Order status updated successfully"
      );

      fetchOrders();
    } catch (error) {
      console.error(
        "Update order error:",
        error
      );

      alert(
        "Unable to update order"
      );
    }
  };

  if (
    !user ||
    user.role !== "admin"
  ) {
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
          <h1>
            Manage Orders
          </h1>

          <p>
            View and update customer orders
          </p>
        </div>

        <Link to="/admin">
          Dashboard
        </Link>
      </div>

      <div className="admin-orders-list">
        <h2>
          All Orders ({orders.length})
        </h2>

        {orders.length === 0 ? (
          <div className="admin-empty">
            <p>
              No orders found.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              className="admin-order-card"
              key={order._id}
            >
              <div className="admin-order-header">
                <div>
                  <h3>
                    Order #
                    {order._id.slice(-8)}
                  </h3>

                  <p>
                    Date:{" "}
                    {new Date(
                      order.createdAt
                    ).toLocaleString()}
                  </p>

                  <p>
                    User:{" "}
                    {order.userId}
                  </p>
                </div>

                <div>
                  <strong>
                    ₹{order.totalAmount}
                  </strong>
                </div>
              </div>

              <div className="admin-order-products">
                {order.products?.map(
                  (item, index) => (
                    <div
                      className="admin-order-product"
                      key={index}
                    >
                      <div>
                        <strong>
                          {item.productId?.name ||
                            "Product"}
                        </strong>

                        <p>
                          Quantity:{" "}
                          {item.quantity}
                        </p>

                        <p>
                          Price: ₹
                          {item.price}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="admin-order-info">
                <p>
                  <strong>
                    Payment:
                  </strong>{" "}
                  {order.paymentMethod ||
                    "Cash on Delivery"}
                </p>

                <p>
                  <strong>
                    Payment Status:
                  </strong>{" "}
                  {order.paymentStatus ||
                    "Pending"}
                </p>

                <p>
                  <strong>
                    Shipping Address:
                  </strong>{" "}
                  {order.shippingAddress?.address},{" "}
                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state}{" "}
                  -{" "}
                  {order.shippingAddress?.pincode}
                </p>
              </div>

              <div className="admin-order-actions">
                <label>
                  Order Status:
                </label>

                <select
                  value={
                    order.status ||
                    "Pending"
                  }
                  onChange={(event) =>
                    updateOrderStatus(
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
          ))
        )}
      </div>
    </div>
  );
}

export default AdminOrders;
