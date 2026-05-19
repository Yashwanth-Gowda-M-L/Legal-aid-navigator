const express = require("express");
const mongoose = require("mongoose");
const { body } = require("express-validator");
const AIChat = require("../models/AIChat");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { generateLegalGuidance, testOpenAiConnection } = require("../utils/openAiService");
const { getAnalystContext } = require("../utils/pythonAnalystService");
const handleValidation = require("../utils/validation");

const router = express.Router();

const testProvider = async (req, res, next) => {
  try {
    const result = await testOpenAiConnection();
    res.status(result.ok ? 200 : 503).json({
      ...result,
      checkedAt: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

router.get("/key-test", testProvider);
router.get("/provider-test", testProvider);

router.post(
  "/chat",
  optionalAuth,
  [body("message").trim().isLength({ min: 2 }).withMessage("Please enter a legal issue.")],
  handleValidation,
  async (req, res, next) => {
    try {
      const messageText = req.body.message;
      const analystContext = await getAnalystContext("legal_chat_guidance", messageText);
      const guidance = await generateLegalGuidance(messageText, analystContext);

      if (!guidance) {
        return res.status(503).json({
          message: "AI legal assistant is unavailable right now. Check AI_PROVIDER, model, and provider configuration."
        });
      }

      if (req.user && mongoose.connection.readyState === 1) {
        await AIChat.create({
          user: req.user._id,
          question: messageText,
          response: guidance.responseText,
          category: guidance.category,
          disclaimer: guidance.disclaimer
        });
      }

      res.json({
        message: guidance.responseText,
        guidance: {
          ...guidance,
          analyst: analystContext?.engine || null
        }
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
