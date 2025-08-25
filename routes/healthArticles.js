// routes/healthArticles.js
const express = require("express");
const router = express.Router();
const HealthArticle = require("../models/HealthArticle");

// GET all articles
router.get("/", async (req, res) => {
  try {
    const articles = await HealthArticle.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: "Server error while fetching articles" });
  }
});

// POST new article
router.post("/", async (req, res) => {
  try {
    const { title, content, link } = req.body;
    const newArticle = new HealthArticle({ title, content, link });
    await newArticle.save();
    res.status(201).json(newArticle);
  } catch (err) {
    res.status(500).json({ error: "Failed to create article" });
  }
});

module.exports = router;
