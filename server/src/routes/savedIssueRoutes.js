const express = require("express");
const mongoose = require("mongoose");
const { body } = require("express-validator");
const SavedIssue = require("../models/SavedIssue");
const { protect } = require("../middleware/authMiddleware");
const handleValidation = require("../utils/validation");

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ savedIssues: [] });
    }

    const savedIssues = await SavedIssue.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ savedIssues });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/",
  protect,
  [
    body("categorySlug").trim().notEmpty().withMessage("Category slug is required."),
    body("categoryTitle").trim().notEmpty().withMessage("Category title is required."),
    body("notes").optional().trim().isLength({ max: 1000 }).withMessage("Notes are too long.")
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const savedIssue = await SavedIssue.create({
        user: req.user._id,
        categorySlug: req.body.categorySlug,
        categoryTitle: req.body.categoryTitle,
        notes: req.body.notes || "",
        guidance: req.body.guidance || ""
      });

      res.status(201).json({ savedIssue });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
