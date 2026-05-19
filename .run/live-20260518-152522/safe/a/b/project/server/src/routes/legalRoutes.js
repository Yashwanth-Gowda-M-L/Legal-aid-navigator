const express = require("express");
const { legalCategories } = require("../data/legalCategories");

const router = express.Router();

router.get("/categories", (req, res) => {
  res.json({ categories: legalCategories });
});

router.get("/categories/:slug", (req, res) => {
  const category = legalCategories.find((item) => item.slug === req.params.slug);
  if (!category) {
    return res.status(404).json({ message: "Legal category not found." });
  }
  res.json({ category });
});

module.exports = router;
