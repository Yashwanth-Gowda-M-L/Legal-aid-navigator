const mongoose = require("mongoose");

const documentDownloadSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    documentSlug: {
      type: String,
      required: true
    },
    documentTitle: {
      type: String,
      required: true
    },
    downloadedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DocumentDownload", documentDownloadSchema);
