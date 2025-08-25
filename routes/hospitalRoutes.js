const express = require("express");
const router = express.Router();
const { getHospitals, addHospital } = require("../controllers/hospitalController");

// GET all hospitals (with optional search)
router.get("/", getHospitals);

// POST add new hospital
router.post("/", addHospital);

module.exports = router;
