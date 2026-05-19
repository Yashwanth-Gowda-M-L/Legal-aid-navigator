const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      preferredLanguage: req.user.preferredLanguage,
      createdAt: req.user.createdAt
    }
  });
});

module.exports = router;
