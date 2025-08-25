const Medication = require("../models/Medication");

// @desc Get all medications
// @route GET /api/medications
exports.getMedications = async (req, res) => {
  try {
    const search = req.query.search || "";
    const meds = await Medication.find({
      name: { $regex: search, $options: "i" }, // case-insensitive search
    });
    res.json(meds);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Add a medication
// @route POST /api/medications
exports.addMedication = async (req, res) => {
  try {
    const med = await Medication.create(req.body);
    res.status(201).json(med);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
