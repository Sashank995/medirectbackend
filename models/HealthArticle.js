// models/HealthArticle.js
const mongoose = require("mongoose");

const HealthArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    link: { type: String }, // optional external reference
  },
  { timestamps: true }
);

module.exports = mongoose.model("HealthArticle", HealthArticleSchema);
