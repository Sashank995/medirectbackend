const HealthRecord = require("../models/HealthRecord");

// @desc Get all health records
// @route GET /api/health
exports.getRecords = async (req, res) => {
  try {
    const records = await HealthRecord.find().sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc Create a new health record
// @route POST /api/health
exports.createRecord = async (req, res) => {
  try {
    const { date, type, title, details } = req.body;
    const newRecord = new HealthRecord({ date, type, title, details });
    const saved = await newRecord.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: "Invalid data", error: error.message });
  }
};

// @desc Get single record
// @route GET /api/health/:id
exports.getRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc Update record
// @route PUT /api/health/:id
exports.updateRecord = async (req, res) => {
  try {
    const updated = await HealthRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Record not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Invalid update", error: error.message });
  }
};

// @desc Delete record
// @route DELETE /api/health/:id
exports.deleteRecord = async (req, res) => {
  try {
    const deleted = await HealthRecord.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
