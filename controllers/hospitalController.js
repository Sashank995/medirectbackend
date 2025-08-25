const Hospital = require("../models/Hospital");

// @desc Get all hospitals
exports.getHospitals = async (req, res) => {
  try {
    const search = req.query.search || "";
    const hospitals = await Hospital.find({
      name: { $regex: search, $options: "i" },
    });
    res.json(hospitals);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc Add a new hospital
exports.addHospital = async (req, res) => {
  try {
    const { name, address, phone, rating, distance } = req.body;

    const hospital = new Hospital({
      name,
      address,
      phone,
      rating,
      distance,
    });

    const savedHospital = await hospital.save();
    res.status(201).json(savedHospital);
  } catch (error) {
    res.status(500).json({ message: "Failed to add hospital", error: error.message });
  }
};
