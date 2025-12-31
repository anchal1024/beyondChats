const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: String,
    link: String,
    excerpt: String,
    content: String, // AI-enhanced content
    referenceLinks: [String], // Links to reference articles used for rewriting
  },
  { timestamps: true }
);

module.exports = mongoose.model("Article", articleSchema);
