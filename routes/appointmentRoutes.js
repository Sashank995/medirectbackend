// import express from "express";
// import Appointment from "../models/Appointment.js";

// const router = express.Router();

// // @GET all appointments
// router.get("/", async (req, res) => {
//   try {
//     const appointments = await Appointment.find();
//     res.json(appointments);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // @POST create new appointment
// router.post("/", async (req, res) => {
//   try {
//     const appt = new Appointment(req.body);
//     const saved = await appt.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // @PUT update appointment
// router.put("/:id", async (req, res) => {
//   try {
//     const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json(updated);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // @DELETE cancel appointment
// router.delete("/:id", async (req, res) => {
//   try {
//     await Appointment.findByIdAndDelete(req.params.id);
//     res.json({ message: "Appointment deleted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;
const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

// Create appointment
router.post("/", async (req, res) => {
  try {
    const appt = new Appointment(req.body);
    await appt.save();
    res.status(201).json(appt);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all appointments
router.get("/", async (req, res) => {
  try {
    const appts = await Appointment.find();
    res.json(appts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get appointment by ID
router.get("/:id", async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ error: "Not found" });
    res.json(appt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update appointment
router.put("/:id", async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(appt);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete appointment
router.delete("/:id", async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
