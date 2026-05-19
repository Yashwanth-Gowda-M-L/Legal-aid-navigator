const express = require("express");
const mongoose = require("mongoose");
const documents = require("../data/documents");
const DocumentDownload = require("../models/DocumentDownload");
const { optionalAuth, protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ documents });
});

router.post("/:slug/download", optionalAuth, async (req, res, next) => {
  try {
    const document = documents.find((item) => item.slug === req.params.slug);
    if (!document) {
      return res.status(404).json({ message: "Document not found." });
    }

    if (req.user && mongoose.connection.readyState === 1) {
      await DocumentDownload.create({
        user: req.user._id,
        documentSlug: document.slug,
        documentTitle: document.title
      });
    }

    res.json({ document });
  } catch (error) {
    next(error);
  }
});

router.get("/downloads/me", protect, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ downloads: [] });
    }

    const downloads = await DocumentDownload.find({ user: req.user._id })
      .sort({ downloadedAt: -1 })
      .limit(8);

    res.json({ downloads });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
