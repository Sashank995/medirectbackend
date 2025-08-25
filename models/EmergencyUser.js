const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  allergies: String,
  chronicConditions: String,
  emergencyContacts: [
    {
      name: String,
      phone: String,
      relation: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
