import CategoryCard from "./CategoryCard";

function Categories() {

  const categories = [
    {
      id: 1,
      name: "Electronics",
      icon: "📱"
    },
    {
      id: 2,
      name: "Fashion",
      icon: "👕"
    },
    {
      id: 3,
      name: "Home",
      icon: "🏠"
    },
    {
      id: 4,
      name: "Beauty",
      icon: "💄"
    },
    {
      id: 5,
      name: "Books",
      icon: "📚"
    },
    {
      id: 6,
      name: "Sports",
      icon: "⚽"
    },
    {
      id: 7,
      name: "Grocery",
      icon: "🛒"
    },
    {
      id: 8,
      name: "Toys",
      icon: "🧸"
    }
  ];

  return (
    <section className="categories">

      <h2>
        Shop By Category
      </h2>

      <p className="category-subtitle">
        Explore our wide range of products
      </p>

      <div className="category-container">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            icon={category.icon}
          />
        ))}

      </div>

    </section>
  );
}

export default Categories;