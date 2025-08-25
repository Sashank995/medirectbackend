// import mongoose from "mongoose";

// const appointmentSchema = new mongoose.Schema(
//   {
//     date: { type: String, required: true },
//     time: { type: String, required: true },
//     doctor: { type: String, required: true },
//     hospital: { type: String, required: true },
//     type: { type: String, required: true },
//     status: { type: String, enum: ["upcoming", "past"], default: "upcoming" },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Appointment", appointmentSchema);
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, required: true },
  doctor: { type: String, required: true },
  hospital: { type: String, required: true },
  type: { type: String, required: true },
  status: { type: String, enum: ["upcoming", "past"], default: "upcoming" }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
