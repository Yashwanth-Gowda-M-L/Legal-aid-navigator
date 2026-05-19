const bcrypt = require("bcryptjs");
const express = require("express");
const jwt = require("jsonwebtoken");
const { body } = require("express-validator");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");
const handleValidation = require("../utils/validation");

const router = express.Router();

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET || "local_dev_secret_change_me", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  preferredLanguage: user.preferredLanguage
});

router.post(
  "/signup",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters."),
    body("email").isEmail().withMessage("Enter a valid email.").normalizeEmail(),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
    body("confirmPassword").custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match.");
      }
      return true;
    })
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, email, password, preferredLanguage } = req.body;
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists." });
      }

      const hashedPassword = await bcrypt.hash(password, 12);
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        preferredLanguage: preferredLanguage || "en"
      });

      res.status(201).json({
        token: signToken(user._id),
        user: publicUser(user)
      });
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Enter a valid email.").normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required.")
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({ message: "Invalid email or password." });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password." });
      }

      res.json({
        token: signToken(user._id),
        user: publicUser(user)
      });
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/forgot-password",
  [body("email").isEmail().withMessage("Enter a valid email.").normalizeEmail()],
  handleValidation,
  async (req, res, next) => {
    try {
      const user = await User.findOne({ email: req.body.email });
      if (user) {
        console.log(`Password reset requested for ${user.email}`);
      }

      res.json({
        message:
          "If this email is registered, password reset instructions will be sent by the administrator."
      });
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/change-password",
  protect,
  [
    body("currentPassword").notEmpty().withMessage("Current password is required."),
    body("newPassword").isLength({ min: 6 }).withMessage("New password must be at least 6 characters.")
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const user = await User.findById(req.user._id);
      const isMatch = await bcrypt.compare(req.body.currentPassword, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Current password is incorrect." });
      }

      user.password = await bcrypt.hash(req.body.newPassword, 12);
      await user.save();

      res.json({ message: "Password changed successfully." });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
