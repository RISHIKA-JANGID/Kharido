const express = require("express");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");
const {protect, adminOnly} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/stats",protect,adminOnly,async (req, res) => {
  try {
    const products = await Product.countDocuments();
    const users = await User.countDocuments();
    const orders = await Order.countDocuments();

 
    const orderData = await Order.find({
    status: {
    $ne: "Cancelled"
    }
  });

    const revenue = orderData.reduce(
    (total, order) =>
    total + order.totalAmount,
        0
  );


    res.json({
      products,
      users,
      orders,
      revenue
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/products",protect,adminOnly, async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.post("/products",protect,adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.put("/products/:id",protect,adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.delete("/products/:id",protect,adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get("/orders",protect,adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("products.productId")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.put("/orders/:id/status",protect,adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;