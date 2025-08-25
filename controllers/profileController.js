const UserProfile = require("../models/UserProfile");

// 📌 Get user profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ email: req.params.email });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Update/Create profile
exports.updateProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findOneAndUpdate(
      { email: req.body.email },
      req.body,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Upload Reports
exports.uploadReport = async (req, res) => {
  try {
    const fileData = req.file;
    if (!fileData) return res.status(400).json({ message: "No file uploaded" });

    const profile = await UserProfile.findOne({ email: req.body.email });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    profile.reports.push({ name: fileData.originalname, file: fileData.path });
    await profile.save();

    res.json({ message: "Report uploaded", reports: profile.reports });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
