const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    rating: { type: Number, default: 0 },
    distance: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hospital", hospitalSchema);
