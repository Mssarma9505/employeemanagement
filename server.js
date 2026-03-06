require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// ENV
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI;

// CONNECT MONGO
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// SCHEMA
const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  position: String,
  task: String,
  company: String
});

const Employee = mongoose.model("Employee", employeeSchema);

// CREATE
app.post("/api/employees", async (req, res) => {
  try {
    const emp = new Employee(req.body);
    await emp.save();
    res.json({ success: true, employee: emp });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// READ
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json({ success: true, employees });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// UPDATE
app.put("/api/employees/:id", async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, employee: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE
app.delete("/api/employees/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// SERVE FRONTEND
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// START SERVER
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
