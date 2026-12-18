import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    price: "",
    oldPrice: "",
    discount: "",
    rating: "",
    description: "",
    category: "",
    image: "",
    stock: ""
  };

  const [form, setForm] = useState(emptyForm);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/products`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch products"
        );
      }

      setProducts(data);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      price: product.price || "",
      oldPrice: product.oldPrice || "",
      discount: product.discount || "",
      rating: product.rating || "",
      description: product.description || "",
      category: product.category || "",
      image: product.image || "",
      stock: product.stock || ""
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const productData = {
        name: form.name,
        price: Number(form.price),
        oldPrice: Number(form.oldPrice) || 0,
        discount: Number(form.discount) || 0,
        rating: Number(form.rating) || 0,
        description: form.description,
        category: form.category,
        image: form.image,
        stock: Number(form.stock) || 0
      };

      const url = editingId
        ? `${API_URL}/api/admin/products/${editingId}`
        : `${API_URL}/api/admin/products`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save product"
        );
      }

      closeForm();
      fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete product"
        );
      }

      fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading products...</p>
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

            <h1>Manage Products</h1>

            <p>
              Add, edit, delete and manage your store products.
            </p>
          </div>

          <button
            className="admin-primary-button"
            onClick={openAddForm}
          >
            + Add Product
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="admin-form-card">

            <div className="admin-form-header">
              <div>
                <span>
                  {editingId
                    ? "EDIT PRODUCT"
                    : "NEW PRODUCT"}
                </span>

                <h2>
                  {editingId
                    ? "Edit Product"
                    : "Add New Product"}
                </h2>
              </div>

              <button
                className="admin-close-button"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="admin-product-form"
            >

              <div className="admin-form-group">
                <label>Product Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="admin-form-row">

                <div className="admin-form-group">
                  <label>Price</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="₹0"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Old Price</label>
                  <input
                    type="number"
                    name="oldPrice"
                    value={form.oldPrice}
                    onChange={handleChange}
                    placeholder="₹0"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Discount %</label>
                  <input
                    type="number"
                    name="discount"
                    value={form.discount}
                    onChange={handleChange}
                    placeholder="0"
                  />
                </div>

              </div>

              <div className="admin-form-row">

                <div className="admin-form-group">
                  <label>Category</label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Category
                    </option>

                    <option value="Electronics">
                      Electronics
                    </option>

                    <option value="Fashion">
                      Fashion
                    </option>

                    <option value="Home">
                      Home
                    </option>

                    <option value="Beauty">
                      Beauty
                    </option>

                    <option value="Books">
                      Books
                    </option>

                    <option value="Sports">
                      Sports
                    </option>

                    <option value="Grocery">
                      Grocery
                    </option>

                    <option value="Toys">
                      Toys
                    </option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Rating</label>

                  <input
                    type="number"
                    name="rating"
                    min="0"
                    max="5"
                    step="0.1"
                    value={form.rating}
                    onChange={handleChange}
                    placeholder="4.5"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Stock</label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="0"
                    required
                  />
                </div>

              </div>

              <div className="admin-form-group">
                <label>Image URL</label>

                <input
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="admin-form-group">
                <label>Description</label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter product description"
                  rows="4"
                />
              </div>

              <div className="admin-form-actions">

                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-primary-button"
                >
                  {editingId
                    ? "Update Product"
                    : "Create Product"}
                </button>

              </div>

            </form>
          </div>
        )}

        {/* Products */}
        <div className="admin-products-card">

          <div className="admin-list-header">
            <div>
              <span>PRODUCT CATALOG</span>
              <h2>All Products</h2>
            </div>

            <div className="admin-product-count">
              {products.length} Products
            </div>
          </div>

          {error ? (
            <div className="admin-empty">
              <h3>Unable to load products</h3>
              <p>{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="admin-empty">
              <div>🛍️</div>
              <h3>No Products Found</h3>
              <p>Add your first product to your store.</p>

              <button
                className="admin-primary-button"
                onClick={openAddForm}
              >
                + Add Product
              </button>
            </div>
          ) : (
            <div className="admin-products-table-wrapper">

              <table className="admin-products-table">

                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>

                      <td>
                        <div className="admin-product-info">

                          <img
                            src={
                              product.image ||
                              "https://via.placeholder.com/60"
                            }
                            alt={product.name}
                          />

                          <div>
                            <strong>
                              {product.name}
                            </strong>

                            <small>
                              ID:{" "}
                              {product._id.slice(-8)}
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        <span className="admin-category-badge">
                          {product.category}
                        </span>
                      </td>

                      <td>
                        <strong>
                          ₹
                          {Number(
                            product.price
                          ).toLocaleString("en-IN")}
                        </strong>
                      </td>

                      <td>
                        <span
                          className={
                            product.stock > 0
                              ? "stock-good"
                              : "stock-out"
                          }
                        >
                          {product.stock > 0
                            ? `${product.stock} in stock`
                            : "Out of stock"}
                        </span>
                      </td>

                      <td>
                        ⭐ {product.rating || 0}
                      </td>

                      <td>
                        <div className="admin-table-actions">

                          <button
                            className="admin-edit-button"
                            onClick={() =>
                              openEditForm(product)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="admin-delete-button"
                            onClick={() =>
                              handleDelete(product._id)
                            }
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminProducts;