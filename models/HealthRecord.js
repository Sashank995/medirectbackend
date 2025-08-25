const mongoose = require("mongoose");

const healthRecordSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["Doctor Visit", "Lab Test", "Hospitalization", "Vaccination", "Other"],
    },
    title: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const HealthRecord = mongoose.model("HealthRecord", healthRecordSchema);
module.exports = HealthRecord;
