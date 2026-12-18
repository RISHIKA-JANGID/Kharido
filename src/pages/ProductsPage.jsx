import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API_URL from "../config";

function ProductsPage() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setLoading(true);

    fetch(`${API_URL}/api/products`)
      .then((response) => response.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setProducts([]);
        setLoading(false);
      });
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (category) {
      result = result.filter(
        (product) =>
          product.category?.toLowerCase() === category.toLowerCase()
      );
    }

    // Search filter
    if (search) {
      const searchText = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name?.toLowerCase().includes(searchText) ||
          product.description?.toLowerCase().includes(searchText) ||
          product.category?.toLowerCase().includes(searchText)
      );
    }

    // Sorting
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    if (sort === "discount") {
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return result;
  }, [products, category, search, sort]);

  const getHeading = () => {
    if (category) {
      return category;
    }

    if (search) {
      return `Search results for "${search}"`;
    }

    return "All Products";
  };

  return (
    <main className="products-page">

      {/* Header */}

      <div className="products-page-header">

        <div>
          <span className="products-label">
            KHARIDO STORE
          </span>

          <h1>{getHeading()}</h1>

          <p>
            {filteredProducts.length} products available
          </p>
        </div>

        <div className="products-sort">

          <label htmlFor="sort">
            Sort by
          </label>

          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">
              Relevance
            </option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

            <option value="rating">
              Customer Rating
            </option>

            <option value="discount">
              Best Discount
            </option>
          </select>

        </div>

      </div>


      {/* Loading */}

      {loading && (
        <div className="products-loading">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      )}


      {/* Products */}

      {!loading && filteredProducts.length > 0 && (

        <div className="product-container">

          {filteredProducts.map((product) => (

            <div
              className="product-card"
              key={product._id}
            >

              <Link
                to={`/product/${product._id}`}
                className="product-card-image"
              >

                {product.discount > 0 && (
                  <span className="product-discount">
                    {product.discount}% OFF
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

              </Link>


              <div className="product-card-info">

                <span className="product-category">
                  {product.category}
                </span>

                <Link
                  to={`/product/${product._id}`}
                  className="product-title"
                >
                  {product.name}
                </Link>


                <div className="product-rating">

                  <span className="product-rating-stars">
                    {"★".repeat(
                      Math.round(product.rating || 0)
                    )}
                  </span>

                  <span className="product-rating-number">
                    {product.rating || 0}
                  </span>

                </div>


                <div className="product-price-row">

                  <span className="product-price">
                    ₹{product.price}
                  </span>

                  {product.oldPrice && (
                    <span className="product-old-price">
                      ₹{product.oldPrice}
                    </span>
                  )}

                </div>


                <div className="product-card-actions">

                  <Link
                    to={`/product/${product._id}`}
                    className="product-view-button"
                  >
                    View Details
                  </Link>

                  <Link
                    to={`/product/${product._id}`}
                    className="product-cart-button"
                  >
                    🛒
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}


      {/* Empty */}

      {!loading && filteredProducts.length === 0 && (

        <div className="products-empty">

          <div>🔍</div>

          <h2>
            No products found
          </h2>

          <p>
            Try another search or browse a different category.
          </p>

          <Link
            to="/products"
            className="products-view-all"
          >
            View All Products →
          </Link>

        </div>

      )}

    </main>
  );
}

export default ProductsPage;