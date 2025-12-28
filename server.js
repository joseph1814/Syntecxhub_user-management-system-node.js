require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");              // ✅ ADD THIS
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

// ✅ SERVE HTML FILES
app.use(express.static(path.join(__dirname, "views")));

// ✅ REGISTER PAGE ROUTE
app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "views/register.html"));
});

// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("DB Error:", err));

// API Routes
app.use("/api/users", userRoutes);

// Test Server
app.get("/", (req, res) => res.send("API Running..."));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server: http://localhost:${port}`));

