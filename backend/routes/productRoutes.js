const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// POST add new product
router.post("/", async (req, res) => {
  try {
    const { id, title, category, price, img } = req.body;
    const product = await Product.create({ id, title, category, price, img });
    res.status(201).json({ message: "Product added successfully ✅", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error", error: err });
  }
});

module.exports = router;
