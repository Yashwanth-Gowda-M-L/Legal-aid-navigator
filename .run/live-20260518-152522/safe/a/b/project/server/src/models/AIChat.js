const mongoose = require("mongoose");

const aiChatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    question: {
      type: String,
      required: true,
      trim: true
    },
    response: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: "general"
    },
    disclaimer: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AIChat", aiChatSchema);
