
const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  async (req, res) => {
    try {
      const {
        userId,
        products,
        totalAmount,
        paymentMethod,
        paymentStatus,
        shippingAddress
      } = req.body;

      if (
        req.user._id.toString() !==
        userId
      ) {
        return res.status(403).json({
          message:
            "You cannot create an order for another user."
        });
      }

      if (
        !products ||
        !Array.isArray(products) ||
        products.length === 0
      ) {
        return res.status(400).json({
          message:
            "Order must contain products."
        });
      }

      if (
        !shippingAddress ||
        !shippingAddress.name ||
        !shippingAddress.phone ||
        !shippingAddress.address ||
        !shippingAddress.city ||
        !shippingAddress.state ||
        !shippingAddress.pincode
      ) {
        return res.status(400).json({
          message:
            "Complete shipping address is required."
        });
      }

      if (
        !/^\d{10}$/.test(
          shippingAddress.phone
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid phone number."
        });
      }

      if (
        !/^\d{6}$/.test(
          shippingAddress.pincode
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid pincode."
        });
      }

      let calculatedTotal = 0;

      const validatedProducts = [];

      for (const item of products) {
        const product =
          await Product.findById(
            item.productId
          );

        if (!product) {
          return res.status(404).json({
            message:
              "A product in your order no longer exists."
          });
        }

        const quantity =
          Number(item.quantity);

        if (
          !Number.isInteger(
            quantity
          ) ||
          quantity <= 0
        ) {
          return res.status(400).json({
            message:
              "Invalid product quantity."
          });
        }

        if (
          quantity >
          product.stock
        ) {
          return res.status(400).json({
            message: `${product.name} has only ${product.stock} items available.`
          });
        }

        calculatedTotal +=
          product.price *
          quantity;

        validatedProducts.push({
          productId:
            product._id,

          quantity,

          price:
            product.price
        });
      }

      const order =
        await Order.create({
          userId,

          products:
            validatedProducts,

          totalAmount:
            calculatedTotal,

          paymentMethod:
            paymentMethod ||
            "Cash on Delivery",

          paymentStatus:
            paymentMethod === "Cash on Delivery"
            ? "Pending"
            : "Paid",

          shippingAddress
        });

      /* REDUCE STOCK */

      for (const item of validatedProducts) {
        await Product.findByIdAndUpdate(
          item.productId,
          {
            $inc: {
              stock:
                -item.quantity
            }
          }
        );
      }

      /* CLEAR CART */

      await Cart.findOneAndUpdate(
        { userId },
        {
          $set: {
            products: []
          }
        }
      );

      res.status(201).json({
        message:
          "Order placed successfully.",
        order
      });
    } catch (error) {
      console.error(
        "Order error:",
        error
      );

      res.status(400).json({
        message:
          error.message
      });
    }
  }
);

/* ================================
   GET MY ORDERS
================================ */

router.get(
  "/:userId",
  protect,
  async (req, res) => {
    try {
      if (
        req.user._id.toString() !==
        req.params.userId
      ) {
        return res.status(403).json({
          message:
            "You cannot access another user's orders."
        });
      }

      const orders =
        await Order.find({
          userId:
            req.params.userId
        })
          .populate(
            "products.productId"
          )
          .sort({
            createdAt: -1
          });

      res.json(orders);
    } catch (error) {
      res.status(500).json({
        message:
          error.message
      });
    }
  }
);

/* ================================
   GET SINGLE ORDER
================================ */

router.get(
  "/single/:id",
  protect,
  async (req, res) => {
    try {
      const order =
        await Order.findById(
          req.params.id
        ).populate(
          "products.productId"
        );

      if (!order) {
        return res.status(404).json({
          message:
            "Order not found."
        });
      }

      if (
        order.userId !==
        req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res.status(403).json({
          message:
            "You cannot access this order."
        });
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({
        message:
          error.message
      });
    }
  }
);

module.exports = router;
