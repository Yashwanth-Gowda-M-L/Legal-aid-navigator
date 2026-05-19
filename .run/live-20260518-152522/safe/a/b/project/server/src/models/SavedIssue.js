const mongoose = require("mongoose");

const savedIssueSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    categorySlug: {
      type: String,
      required: true
    },
    categoryTitle: {
      type: String,
      required: true
    },
    notes: {
      type: String,
      default: ""
    },
    guidance: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["saved", "in-progress", "resolved"],
      default: "saved"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SavedIssue", savedIssueSchema);
