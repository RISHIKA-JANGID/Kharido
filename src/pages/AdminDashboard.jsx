import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    users: 0,
    orders: 0,
    revenue: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/admin/stats`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load dashboard"
          );
        }

        setStats(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <div className="admin-error-box">
          <div className="admin-error-icon">!</div>
          <h2>Unable to load dashboard</h2>
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="admin-primary-button"
          >
            Try Again
          </button>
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
            <span className="admin-eyebrow">
              KHARIDO ADMIN PANEL
            </span>

            <h1>Dashboard</h1>

            <p>
              Manage your store, products and customer orders.
            </p>
          </div>

          <Link
            to="/"
            className="admin-store-button"
          >
            ← Back to Store
          </Link>
        </div>

        {/* Stats */}
        <div className="admin-stats-grid">

          <div className="admin-stat-card">
            <div className="admin-stat-icon product-icon">
              🛍️
            </div>

            <div>
              <span>Total Products</span>
              <strong>{stats.products}</strong>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon user-icon">
              👥
            </div>

            <div>
              <span>Total Users</span>
              <strong>{stats.users}</strong>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon order-icon">
              📦
            </div>

            <div>
              <span>Total Orders</span>
              <strong>{stats.orders}</strong>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon revenue-icon">
              ₹
            </div>

            <div>
              <span>Total Revenue</span>
              <strong>
                ₹{Number(stats.revenue || 0).toLocaleString("en-IN")}
              </strong>
            </div>
          </div>

        </div>

        {/* Management */}
        <div className="admin-management-section">

          <div className="admin-section-heading">
            <div>
              <span>STORE MANAGEMENT</span>
              <h2>Manage Your Store</h2>
            </div>
          </div>

          <div className="admin-management-grid">

            <Link
              to="/admin/products"
              className="admin-management-card"
            >
              <div className="management-card-icon">
                🛍️
              </div>

              <div className="management-card-content">
                <h3>Manage Products</h3>

                <p>
                  Add new products, edit existing products,
                  update prices and manage stock.
                </p>

                <span>
                  Open Products →
                </span>
              </div>
            </Link>

            <Link
              to="/admin/orders"
              className="admin-management-card"
            >
              <div className="management-card-icon">
                📦
              </div>

              <div className="management-card-content">
                <h3>Manage Orders</h3>

                <p>
                  View customer orders and update order
                  status from pending to delivered.
                </p>

                <span>
                  Open Orders →
                </span>
              </div>
            </Link>

          </div>
        </div>

        {/* Quick Actions */}
        <div className="admin-quick-section">

          <div className="admin-section-heading">
            <div>
              <span>QUICK ACTIONS</span>
              <h2>Frequently Used</h2>
            </div>
          </div>

          <div className="admin-quick-grid">

            <Link
              to="/admin/products"
              className="admin-quick-button"
            >
              <span>＋</span>
              Add Product
            </Link>

            <Link
              to="/admin/orders"
              className="admin-quick-button"
            >
              <span>📋</span>
              View Orders
            </Link>

            <Link
              to="/products"
              className="admin-quick-button"
            >
              <span>👁</span>
              View Store
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;