const express = require("express");
const multer = require("multer");
const { getProfile, updateProfile, uploadReport } = require("../controllers/profileController");

const router = express.Router();

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
router.get("/:email", getProfile);      // GET profile by email
router.post("/", updateProfile);        // Create/Update profile
router.post("/upload", upload.single("report"), uploadReport); // Upload report

module.exports = router;
