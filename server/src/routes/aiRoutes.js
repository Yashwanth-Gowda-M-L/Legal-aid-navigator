const express = require("express");
const mongoose = require("mongoose");
const { body } = require("express-validator");
const AIChat = require("../models/AIChat");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { DEFAULT_AI_MODEL, generateAIResponse } = require("../utils/geminiService");
const handleValidation = require("../utils/validation");

const router = express.Router();
const disclaimer =
  "This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.";

router.post(
  "/chat",
  optionalAuth,
  [body("message").trim().isLength({ min: 2 }).withMessage("Please enter a legal issue.")],
  handleValidation,
  async (req, res, next) => {
    try {
      const messageText = req.body.message;
      const reply = await generateAIResponse(messageText);

      if (req.user && mongoose.connection.readyState === 1) {
        await AIChat.create({
          user: req.user._id,
          question: messageText,
          response: reply,
          category: `gemini:${process.env.AI_MODEL || DEFAULT_AI_MODEL}`,
          disclaimer
        });
      }

      return res.json({
        success: true,
        reply
      });
    } catch (error) {
      console.error("AI chat route error:", error.message);
      return res.status(error.statusCode || 500).json({
        success: false,
        reply:
          "AI service is not available right now. Please check the Gemini API key, model name, quota, and network access.",
        error: error.message
      });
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
