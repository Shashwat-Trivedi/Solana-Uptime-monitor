// src/index.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/websites", require("./routes/websiteRoutes"));

app.get("/", (req, res) => {
  res.send("Uptime Monitor API");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
