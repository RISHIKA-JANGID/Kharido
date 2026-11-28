
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    oldPrice: "",
    discount: "",
    rating: "",
    category: "Electronics",
    image: "",
    stock: "",
    description: ""
  });

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token =
    localStorage.getItem("token");

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/products`,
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
        setProducts(data);
      } else {
        console.error(
          data.message ||
            "Unable to fetch products"
        );
      }
    } catch (error) {
      console.error(
        "Products error:",
        error
      );
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetchProducts();
    }
  }, [user?.role]);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
      oldPrice: "",
      discount: "",
      rating: "",
      category: "Electronics",
      image: "",
      stock: "",
      description: ""
    });

    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const url = editingId
        ? `${API_URL}/api/admin/products/${editingId}`
        : `${API_URL}/api/admin/products`;

      const response = await fetch(url, {
        method: editingId
          ? "PUT"
          : "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`
        },

        body: JSON.stringify({
          ...form,

          price:
            Number(form.price),

          oldPrice:
            Number(form.oldPrice),

          discount:
            Number(form.discount),

          rating:
            Number(form.rating),

          stock:
            Number(form.stock)
        })
      });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Something went wrong"
        );
        return;
      }

      alert(
        editingId
          ? "Product updated successfully"
          : "Product added successfully"
      );

      resetForm();

      fetchProducts();
    } catch (error) {
      console.error(
        "Save product error:",
        error
      );

      alert(
        "Unable to save product"
      );
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);

    setForm({
      name:
        product.name || "",

      price:
        product.price || "",

      oldPrice:
        product.oldPrice || "",

      discount:
        product.discount || "",

      rating:
        product.rating || "",

      category:
        product.category ||
        "Electronics",

      image:
        product.image || "",

      stock:
        product.stock || "",

      description:
        product.description || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const deleteProduct = async (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/admin/products/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to delete product"
        );
        return;
      }

      alert(
        "Product deleted successfully"
      );

      fetchProducts();
    } catch (error) {
      console.error(
        "Delete product error:",
        error
      );

      alert(
        "Unable to delete product"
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
    <div className="admin-products">
      <div className="admin-page-header">
        <div>
          <h1>
            Manage Products
          </h1>

          <p>
            Add, edit and delete products
          </p>
        </div>

        <Link to="/admin">
          Dashboard
        </Link>
      </div>

      <form
        className="admin-product-form"
        onSubmit={handleSubmit}
      >
        <h2>
          {editingId
            ? "Edit Product"
            : "Add New Product"}
        </h2>

        <div className="admin-form-grid">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product name"
            required
          />

          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            required
          />

          <input
            name="oldPrice"
            type="number"
            value={form.oldPrice}
            onChange={handleChange}
            placeholder="Old price"
          />

          <input
            name="discount"
            type="number"
            value={form.discount}
            onChange={handleChange}
            placeholder="Discount %"
          />

          <input
            name="rating"
            type="number"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
            placeholder="Rating"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>
              Electronics
            </option>

            <option>
              Fashion
            </option>

            <option>
              Home
            </option>

            <option>
              Beauty
            </option>

            <option>
              Books
            </option>

            <option>
              Sports
            </option>

            <option>
              Grocery
            </option>

            <option>
              Toys
            </option>
          </select>

          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            placeholder="Stock"
            required
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            required
          />
        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Product description"
          rows="4"
        />

        <div className="admin-form-buttons">
          <button type="submit">
            {editingId
              ? "Update Product"
              : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-products-list">
        <h2>
          All Products ({products.length})
        </h2>

        <div className="admin-product-table">
          {products.map(
            (product) => (
              <div
                className="admin-product-row"
                key={product._id}
              >
                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="admin-product-details">
                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    {product.category}
                  </p>

                  <strong>
                    ₹{product.price}
                  </strong>

                  <span>
                    Stock:{" "}
                    {product.stock}
                  </span>
                </div>

                <div className="admin-product-actions">
                  <button
                    onClick={() =>
                      editProduct(
                        product
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteProduct(
                        product._id
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;
