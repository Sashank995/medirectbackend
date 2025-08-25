const mongoose = require("mongoose");

const medicalHistorySchema = new mongoose.Schema({
  date: { type: Date, required: true },
  condition: { type: String, required: true },
  doctor: { type: String, required: true },
});

const appointmentSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  time: { type: String, required: true },
  doctor: { type: String, required: true },
  department: { type: String, required: true },
});

const prescriptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  file: { type: String }, // file path
});

const reportSchema = new mongoose.Schema({
  name: { type: String, required: true },
  file: { type: String }, // uploaded file path
});

const userProfileSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  address: String,
  dob: Date,
  bloodGroup: String,
  insurance: String,
  medicalHistory: [medicalHistorySchema],
  appointments: [appointmentSchema],
  prescriptions: [prescriptionSchema],
  reports: [reportSchema],
});

module.exports = mongoose.model("UserProfile", userProfileSchema);
