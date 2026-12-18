import { Link } from "react-router-dom";

function Categories() {
  const categories = [
    {
      name: "Electronics",
      icon: "📱",
      description: "Mobiles, laptops, gadgets & more",
      color: "electronics",
    },
    {
      name: "Fashion",
      icon: "👕",
      description: "Clothing, shoes & accessories",
      color: "fashion",
    },
    {
      name: "Home",
      icon: "🏠",
      description: "Furniture, decor & essentials",
      color: "home",
    },
    {
      name: "Beauty",
      icon: "💄",
      description: "Makeup, skincare & personal care",
      color: "beauty",
    },
    {
      name: "Books",
      icon: "📚",
      description: "Books, novels & learning",
      color: "books",
    },
    {
      name: "Sports",
      icon: "⚽",
      description: "Fitness, sports & outdoor gear",
      color: "sports",
    },
    {
      name: "Grocery",
      icon: "🛒",
      description: "Daily groceries & essentials",
      color: "grocery",
    },
    {
      name: "Toys",
      icon: "🧸",
      description: "Toys, games & kids products",
      color: "toys",
    },
  ];

  return (
    <section className="categories-section">

      <div className="categories-container">

        {/* Section Header */}

        <div className="categories-header">

          <div>
            <span className="categories-label">
              DISCOVER
            </span>

            <h2>
              Explore All Categories
            </h2>

            <p>
              Find everything you need, all in one place.
            </p>
          </div>

          <Link
            to="/products"
            className="categories-view-all"
          >
            View All Products →
          </Link>

        </div>


        {/* Category Grid */}

        <div className="categories-grid">

          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(
                category.name
              )}`}
              className={`category-card ${category.color}`}
            >

              <div className="category-card-top">

                <div className="category-icon">
                  {category.icon}
                </div>

                <span className="category-arrow">
                  →
                </span>

              </div>

              <h3>
                {category.name}
              </h3>

              <p>
                {category.description}
              </p>

              <span className="category-shop">
                Shop now →
              </span>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;