const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const examRoutes = require("./routes/examRoutes");
const resultRoutes = require("./routes/resultRoutes");
const proctorRoutes = require("./routes/proctorRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/exams", examRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/proctor", proctorRoutes);

app.get("/", (req, res) => {
  res.send("ExamShield API Running");
});

module.exports = app;