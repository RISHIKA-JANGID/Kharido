
const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const router = express.Router();


/* ================================
   GET CART
================================ */

router.get("/:userId", async (req, res) => {
  try {

    const cart = await Cart.findOne({
      userId: req.params.userId
    }).populate("products.productId");

    if (!cart) {
      return res.json({
        products: []
      });
    }

    res.json(cart);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});


/* ================================
   ADD TO CART
================================ */

router.post("/:userId", async (req, res) => {
  try {

    const {
      productId,
      quantity
    } = req.body;

    const product =
      await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.stock <= 0) {
      return res.status(400).json({
        message: "Product is out of stock"
      });
    }

    const addQuantity =
      quantity || 1;

    let cart = await Cart.findOne({
      userId: req.params.userId
    });

    if (!cart) {

      if (addQuantity > product.stock) {
        return res.status(400).json({
          message:
            `Only ${product.stock} items available`
        });
      }

      cart = new Cart({
        userId: req.params.userId,

        products: [
          {
            productId,
            quantity: addQuantity
          }
        ]
      });

    } else {

      const existingProduct =
        cart.products.find(
          (item) =>
            item.productId.toString() ===
            productId
        );

      if (existingProduct) {

        const newQuantity =
          existingProduct.quantity +
          addQuantity;

        if (newQuantity > product.stock) {
          return res.status(400).json({
            message:
              `Only ${product.stock} items available`
          });
        }

        existingProduct.quantity =
          newQuantity;

      } else {

        if (addQuantity > product.stock) {
          return res.status(400).json({
            message:
              `Only ${product.stock} items available`
          });
        }

        cart.products.push({
          productId,
          quantity: addQuantity
        });

      }
    }

    await cart.save();

    const updatedCart =
      await Cart.findOne({
        userId: req.params.userId
      }).populate("products.productId");

    res.status(201).json(updatedCart);

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }
});


/* ================================
   UPDATE QUANTITY
================================ */

router.put(
  "/:userId/:productId",
  async (req, res) => {

    try {

      const {
        quantity
      } = req.body;

      const product =
        await Product.findById(
          req.params.productId
        );

      if (!product) {
        return res.status(404).json({
          message: "Product not found"
        });
      }

      const cart =
        await Cart.findOne({
          userId: req.params.userId
        });

      if (!cart) {
        return res.status(404).json({
          message: "Cart not found"
        });
      }

      const item =
        cart.products.find(
          (item) =>
            item.productId.toString() ===
            req.params.productId
        );

      if (!item) {
        return res.status(404).json({
          message:
            "Product not found in cart"
        });
      }

      if (quantity <= 0) {

        cart.products =
          cart.products.filter(
            (item) =>
              item.productId.toString() !==
              req.params.productId
          );

      } else {

        if (quantity > product.stock) {
          return res.status(400).json({
            message:
              `Only ${product.stock} items available`
          });
        }

        item.quantity = quantity;
      }

      await cart.save();

      const updatedCart =
        await Cart.findOne({
          userId: req.params.userId
        }).populate(
          "products.productId"
        );

      res.json(updatedCart);

    } catch (error) {

      res.status(400).json({
        message: error.message
      });

    }
  }
);


/* ================================
   REMOVE FROM CART
================================ */

router.delete(
  "/:userId/:productId",
  async (req, res) => {

    try {

      const cart =
        await Cart.findOne({
          userId: req.params.userId
        });

      if (!cart) {
        return res.status(404).json({
          message: "Cart not found"
        });
      }

      cart.products =
        cart.products.filter(
          (item) =>
            item.productId.toString() !==
            req.params.productId
        );

      await cart.save();

      const updatedCart =
        await Cart.findOne({
          userId: req.params.userId
        }).populate(
          "products.productId"
        );

      res.json(updatedCart);

    } catch (error) {

      res.status(400).json({
        message: error.message
      });

    }
  }
);


module.exports = router;
