
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

function Products() {
  const [products, setProducts] = useState([]);

  const [searchParams, setSearchParams] =
    useSearchParams();

  const searchFromUrl =
    searchParams.get("search") || "";

  const categoryFromUrl =
    searchParams.get("category") || "All";

  const sortFromUrl =
    searchParams.get("sort") || "default";

  const [search, setSearch] =
    useState(searchFromUrl);

  const [category, setCategory] =
    useState(categoryFromUrl);

  const [sort, setSort] =
    useState(sortFromUrl);

  useEffect(() => {
    fetch(
      "http://localhost:5000/api/products"
    )
      .then((response) =>
        response.json()
      )
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error(
          "Error fetching products:",
          error
        );
      });
  }, []);

  useEffect(() => {
    setSearch(searchFromUrl);
    setCategory(categoryFromUrl);
    setSort(sortFromUrl);
  }, [
    searchFromUrl,
    categoryFromUrl,
    sortFromUrl
  ]);

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Home",
    "Beauty",
    "Books",
    "Sports",
    "Grocery",
    "Toys"
  ];

  let filteredProducts =
    products.filter((product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        product.category ===
          category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  /* SORT PRODUCTS */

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
        b.rating - a.rating
    );
  }

  if (sort === "discount") {
    filteredProducts.sort(
      (a, b) =>
        b.discount - a.discount
    );
  }

  const handleCategory = (item) => {

    const params =
      new URLSearchParams(
        searchParams
      );

    if (item === "All") {
      params.delete("category");
    } else {
      params.set(
        "category",
        item
      );
    }

    setSearchParams(params);
  };

  const handleSearch = (event) => {

    const value =
      event.target.value;

    const params =
      new URLSearchParams(
        searchParams
      );

    if (value.trim()) {
      params.set(
        "search",
        value
      );
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  };

  const handleSort = (event) => {

    const value =
      event.target.value;

    const params =
      new URLSearchParams(
        searchParams
      );

    if (value === "default") {
      params.delete("sort");
    } else {
      params.set(
        "sort",
        value
      );
    }

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setSearchParams({});
  };

  return (
    <section className="products">

      <h2>
        Featured Products
      </h2>

      <p className="products-subtitle">
        Discover our most popular
        products
      </p>


      {/* SEARCH */}

      <div className="product-search">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={
            handleSearch
          }
        />

        {search && (
          <button
            onClick={() => {

              const params =
                new URLSearchParams(
                  searchParams
                );

              params.delete(
                "search"
              );

              setSearchParams(
                params
              );
            }}
          >
            ×
          </button>
        )}

      </div>


      {/* CATEGORIES */}

      <div className="product-filters">

        {categories.map(
          (item) => (
            <button
              key={item}
              className={
                category === item
                  ? "active"
                  : ""
              }
              onClick={() =>
                handleCategory(
                  item
                )
              }
            >
              {item}
            </button>
          )
        )}

      </div>


      {/* SORT */}

      <div className="product-toolbar">

        <p>
          {filteredProducts.length}{" "}
          products found
        </p>

        <select
          value={sort}
          onChange={handleSort}
        >
          <option value="default">
            Sort By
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
            Discount
          </option>
        </select>

      </div>


      {/* PRODUCTS */}

      {filteredProducts.length >
      0 ? (

        <div className="product-container">

          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={
                  product._id
                }
                id={
                  product._id
                }
                name={
                  product.name
                }
                category={
                  product.category
                }
                price={
                  product.price
                }
                oldPrice={
                  product.oldPrice
                }
                discount={
                  product.discount
                }
                rating={
                  product.rating
                }
                image={
                  product.image
                }
                stock={
                  product.stock
                }
              />
            )
          )}

        </div>

      ) : (

        <div className="no-products">

          <h3>
            No products found
          </h3>

          <p>
            Try another search
            or category.
          </p>

          <button
            onClick={
              clearFilters
            }
          >
            Clear Filters
          </button>

        </div>

      )}

    </section>
  );
}

export default Products;
