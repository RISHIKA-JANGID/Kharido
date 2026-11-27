
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ProductCard({
  id,
  name,
  category,
  price,
  oldPrice,
  discount,
  rating,
  image,
  stock
}) {
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!user || !token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (stock <= 0) {
      alert("Product is out of stock.");
      return;
    }

    try {
      setAdding(true);

      const response = await fetch(
        `http://localhost:5000/api/cart/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            productId: id,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to add product.");
        return;
      }

      alert("Product added to cart!");
    } catch (error) {
      console.error("Add to cart error:", error);
      alert("Unable to connect to server.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-image">
        <img src={image} alt={name} loading="lazy" />

        {discount > 0 && (
          <span className="discount-badge">
            {discount}% OFF
          </span>
        )}
      </Link>

      <div className="product-info">
        <p className="product-category">{category}</p>

        <Link to={`/product/${id}`} className="product-name">
          {name}
        </Link>

        <div className="product-rating">
          ⭐ {rating || 0}
        </div>

        <div className="product-prices">
          <strong>₹{price}</strong>

          {oldPrice && <span>₹{oldPrice}</span>}
        </div>

        <p className="product-stock">
          {stock > 0
            ? `${stock} available`
            : "Out of stock"}
        </p>

        <button
          className="add-cart-button"
          onClick={handleAddToCart}
          disabled={adding || stock <= 0}
        >
          {adding
            ? "Adding..."
            : stock <= 0
            ? "Out of Stock"
            : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
