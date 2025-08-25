const express = require("express");
const Emergency = require("../models/Emergency");
const User = require("../models/User");

const router = express.Router();

// 📍 Save location
router.post("/location", async (req, res) => {
  try {
    const { userId, location } = req.body;
    const emergency = new Emergency({ userId, location });
    await emergency.save();
    res.status(201).json({ message: "Location saved", emergency });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🚨 Panic button
router.post("/panic", async (req, res) => {
  try {
    const { userId, location } = req.body;

    const emergency = new Emergency({ userId, location, panicTriggered: true });
    await emergency.save();

    // Fetch user contacts (simulate notification)
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Here you could integrate Twilio / SendGrid
    console.log("🚨 Panic Alert! Notify contacts:", user.emergencyContacts);

    res.json({ message: "Panic alert sent to contacts", emergency });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🧑 Fetch Medical ID
router.get("/medical-id/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
