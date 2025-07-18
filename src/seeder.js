import mongoose from "mongoose";
import dotenv from "dotenv";
import Website from "./models/Website.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const seedSites = async () => {
  await connectDB();

 const sites = [
  { name: "Example", url: "https://example.com", isUp: true },
  { name: "NonExistent", url: "https://nonexistent1234.com", isUp: true },
  { name: "Google", url: "https://google.com", isUp: true },
  { name: "YouTube", url: "https://youtube.com", isUp: true },
  { name: "Github", url: "https://github.com", isUp: true },
  { name: "InvalidURL", url: "http://thissitedoesnotexist.abc", isUp: true },
];

  await Website.deleteMany({});
  await Website.insertMany(sites);

  console.log("Seeded websites");
  process.exit();
};

seedSites();
