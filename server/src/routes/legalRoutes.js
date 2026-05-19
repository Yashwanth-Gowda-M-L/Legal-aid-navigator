const express = require("express");
const { getLegalCategories, getLegalCategory } = require("../utils/legalCategoryService");

const router = express.Router();

router.get("/categories", async (req, res, next) => {
  try {
    const result = await getLegalCategories({ refresh: req.query.refresh === "true" });
    res.json(result);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
});

router.get("/categories/:slug", async (req, res, next) => {
  try {
    const result = await getLegalCategory(req.params.slug);
    res.json(result);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
});

module.exports = router;
