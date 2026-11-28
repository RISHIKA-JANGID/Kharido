
import {
  useEffect,
  useState
} from "react";
import {
  useSearchParams
} from "react-router-dom";
import ProductCard from "../components/ProductCard";
import API_URL from "../config";

function Products() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [searchParams, setSearchParams] =
    useSearchParams();

  const searchQuery =
    searchParams.get("search") || "";

  const category =
    searchParams.get("category") || "";

  const sort =
    searchParams.get("sort") || "";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/products`
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to fetch products"
        );
      }

      setProducts(data);
    } catch (error) {
      console.error(
        "Products error:",
        error
      );

      setError(
        "Unable to load products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  let filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        !searchQuery ||
        product.name
          ?.toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          );

      const matchesCategory =
        !category ||
        product.category
          ?.toLowerCase() ===
          category.toLowerCase();

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  if (sort === "price-low") {
    filteredProducts.sort(
      (a, b) =>
        a.price - b.price
    );
  }

  if (sort === "price-high") {
    filteredProducts.sort(
      (a, b) =>
        b.price - a.price
    );
  }

  if (sort === "rating") {
    filteredProducts.sort(
      (a, b) =>
        (b.rating || 0) -
        (a.rating || 0)
    );
  }

  if (sort === "discount") {
    filteredProducts.sort(
      (a, b) =>
        (b.discount || 0) -
        (a.discount || 0)
    );
  }

  const handleSort = (event) => {
    const value =
      event.target.value;

    const newParams =
      new URLSearchParams(
        searchParams
      );

    if (value) {
      newParams.set(
        "sort",
        value
      );
    } else {
      newParams.delete("sort");
    }

    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-loading">
          <h2>
            Loading products...
          </h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-page">
        <div className="products-error">
          <h2>
            {error}
          </h2>

          <button
            onClick={fetchProducts}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <div>
          <h1>
            {category
              ? `${category} Products`
              : searchQuery
              ? `Search results for "${searchQuery}"`
              : "All Products"}
          </h1>

          <p>
            {filteredProducts.length}{" "}
            product
            {filteredProducts.length !==
            1
              ? "s"
              : ""}
          </p>
        </div>

        <div className="products-sort">
          <label htmlFor="sort">
            Sort by:
          </label>

          <select
            id="sort"
            value={sort}
            onChange={handleSort}
          >
            <option value="">
              Default
            </option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

            <option value="rating">
              Rating
            </option>

            <option value="discount">
              Discount
            </option>
          </select>
        </div>
      </div>

      {(searchQuery ||
        category ||
        sort) && (
        <div className="products-filters">
          {searchQuery && (
            <span>
              Search:{" "}
              {searchQuery}
            </span>
          )}

          {category && (
            <span>
              Category:{" "}
              {category}
            </span>
          )}

          {sort && (
            <span>
              Sorted
            </span>
          )}

          <button
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}

      {filteredProducts.length ===
      0 ? (
        <div className="products-empty">
          <h2>
            No products found
          </h2>

          <p>
            Try another search or
            category.
          </p>

          <button
            onClick={clearFilters}
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

export default Products;
