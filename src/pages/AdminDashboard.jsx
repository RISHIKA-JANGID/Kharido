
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

  const user = JSON.parse(
    localStorage.getItem("user")
  );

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

        if (response.ok) {
          setStats(data);
        } else {
          console.error(
            data.message || "Unable to fetch stats"
          );
        }
      } catch (error) {
        console.error("Stats error:", error);
      }
    };

    if (user?.role === "admin") {
      fetchStats();
    }
  }, []);

  if (!user || user.role !== "admin") {
    return (
      <div className="admin-page">
        <h2>Access Denied</h2>

        <p>
          Admin access is required.
        </p>

        <Link to="/">
          Back to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>

          <p>
            Welcome back, {user.name}
          </p>
        </div>

        <Link
          to="/"
          className="admin-home-button"
        >
          Back to Store
        </Link>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <span>📦</span>

          <p>Total Products</p>

          <h2>
            {stats.products}
          </h2>
        </div>

        <div className="admin-stat-card">
          <span>👥</span>

          <p>Total Users</p>

          <h2>
            {stats.users}
          </h2>
        </div>

        <div className="admin-stat-card">
          <span>🛒</span>

          <p>Total Orders</p>

          <h2>
            {stats.orders}
          </h2>
        </div>

        <div className="admin-stat-card">
          <span>💰</span>

          <p>Total Revenue</p>

          <h2>
            ₹{stats.revenue}
          </h2>
        </div>
      </div>

      <div className="admin-actions">
        <Link to="/admin/products">
          <span>📦</span>
          Manage Products
        </Link>

        <Link to="/admin/orders">
          <span>🚚</span>
          Manage Orders
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
