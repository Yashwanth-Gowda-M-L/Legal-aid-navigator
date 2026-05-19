const express = require("express");
const mongoose = require("mongoose");
const { body } = require("express-validator");
const AIChat = require("../models/AIChat");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { getLegalGuidance } = require("../utils/legalGuidance");
const handleValidation = require("../utils/validation");

const router = express.Router();

router.post(
  "/chat",
  optionalAuth,
  [body("message").trim().isLength({ min: 2 }).withMessage("Please enter a legal issue.")],
  handleValidation,
  async (req, res, next) => {
    try {
      const guidance = getLegalGuidance(req.body.message);

      if (req.user && mongoose.connection.readyState === 1) {
        await AIChat.create({
          user: req.user._id,
          question: req.body.message,
          response: guidance.responseText,
          category: guidance.category,
          disclaimer: guidance.disclaimer
        });
      }

      res.json({
        message: guidance.responseText,
        guidance
      });
    } catch (error) {
      next(error);
    }
  }
);

router.get("/chats", protect, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ chats: [] });
    }

    const chats = await AIChat.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(8);
    res.json({ chats });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
