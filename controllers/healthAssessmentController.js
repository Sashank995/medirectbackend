const HealthAssessment = require("../models/HealthAssessment");

// @desc Save health assessment
// @route POST /api/health
const createAssessment = async (req, res) => {
  try {
    const { age, gender, weight, height, symptoms } = req.body;

    if (!age || !gender || !weight || !height) {
      return res.status(400).json({ message: "All fields except symptoms are required" });
    }

    const newAssessment = await HealthAssessment.create({
      age,
      gender,
      weight,
      height,
      symptoms,
    });

    res.status(201).json(newAssessment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all assessments
// @route GET /api/health
const getAssessments = async (req, res) => {
  try {
    const assessments = await HealthAssessment.find().sort({ createdAt: -1 });
    res.status(200).json(assessments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAssessment,
  getAssessments,
};

