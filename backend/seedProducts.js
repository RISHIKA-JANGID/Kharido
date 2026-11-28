
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 1499,
    oldPrice: 2499,
    discount: 40,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    description:
      "Enjoy clear sound and comfortable listening with these wireless Bluetooth headphones. Perfect for music, movies, gaming and calls.",
    stock: 25
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    oldPrice: 3499,
    discount: 43,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    description:
      "A stylish smart watch with a modern design. Track your daily activity and stay connected throughout the day.",
    stock: 20
  },
  {
    name: "Casual Sneakers",
    category: "Fashion",
    price: 1299,
    oldPrice: 1999,
    discount: 35,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    description:
      "Comfortable casual sneakers designed for everyday use. Lightweight, stylish and easy to wear.",
    stock: 30
  },
  {
    name: "Modern Backpack",
    category: "Fashion",
    price: 899,
    oldPrice: 1499,
    discount: 40,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    description:
      "A modern backpack suitable for college, office and travel with enough space for your daily essentials.",
    stock: 35
  },
  {
    name: "Minimal Table Lamp",
    category: "Home",
    price: 699,
    oldPrice: 999,
    discount: 30,
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
    description:
      "Add a warm and elegant touch to your room with this minimal table lamp.",
    stock: 20
  },
  {
    name: "Classic Analog Watch",
    category: "Fashion",
    price: 1599,
    oldPrice: 2999,
    discount: 47,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
    description:
      "A classic analog watch combining timeless style with a sophisticated design.",
    stock: 15
  },
  {
    name: "Premium Coffee Mug",
    category: "Home",
    price: 399,
    oldPrice: 599,
    discount: 33,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
    description:
      "A premium ceramic coffee mug suitable for home and office use.",
    stock: 40
  },
  {
    name: "Running Sports Shoes",
    category: "Sports",
    price: 1799,
    oldPrice: 2999,
    discount: 40,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    description:
      "Comfortable running shoes designed for workouts, jogging and everyday sports activities.",
    stock: 25
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log("8 products inserted successfully");

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

seedProducts();