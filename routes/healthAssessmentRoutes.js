const express = require("express");
const router = express.Router();
const {
  createAssessment,
  getAssessments,
} = require("../controllers/healthAssessmentController");

// POST: Save health assessment
router.post("/", createAssessment);

// GET: Fetch all assessments
router.get("/", getAssessments);

module.exports = router;




