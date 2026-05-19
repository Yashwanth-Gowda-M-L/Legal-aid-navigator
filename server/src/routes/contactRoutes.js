const express = require("express");
const { body } = require("express-validator");
const ContactMessage = require("../models/ContactMessage");
const handleValidation = require("../utils/validation");

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters."),
    body("email").isEmail().withMessage("Enter a valid email.").normalizeEmail(),
    body("subject").trim().isLength({ min: 3 }).withMessage("Subject must be at least 3 characters."),
    body("message").trim().isLength({ min: 10 }).withMessage("Message must be at least 10 characters.")
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const message = await ContactMessage.create(req.body);
      res.status(201).json({
        message: "Your message has been received.",
        contactId: message._id
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
