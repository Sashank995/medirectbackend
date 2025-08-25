const mongoose = require("mongoose");

const HealthAssessmentSchema = new mongoose.Schema(
  {
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    weight: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
    symptoms: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("HealthAssessment", HealthAssessmentSchema);


