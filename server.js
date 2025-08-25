
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const healthRoutes = require("./routes/healthAssessmentRoutes"); // ✅ import routes
const medicationRoutes = require("./routes/medicationRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
const healthArticlesRoute = require("./routes/healthArticles");


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // <-- now this works
app.use("/api/appointments", appointmentRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/health-articles", healthArticlesRoute);





// Routes
app.get("/", (req, res) => {
  res.send("MedDirect Backend API is running ✅");
});

app.use("/api/sashank", require("./routes/userRoutes"));
app.use("/api/assessment", healthRoutes); // ✅ mount route
app.use("/api/medications", medicationRoutes);
app.use("/api/hospitals", require("./routes/hospitalRoutes"));
const profileRoutes = require("./routes/profileRoutes");
app.use("/api/profile", profileRoutes);
app.use("/api/health-history", require("./routes/healthRoutes"));


// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
