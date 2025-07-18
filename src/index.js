import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import websiteRoutes from "./routes/websiteRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/websites", websiteRoutes);

app.get("/", (req, res) => {
  res.send("Uptime Monitor API");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
