const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    usage: { type: String, required: true },
    dosage: { type: String, required: true },
    sideEffects: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medication", medicationSchema);
