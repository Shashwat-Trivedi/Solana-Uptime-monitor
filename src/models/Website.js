import mongoose from "mongoose";

const websiteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  isUp: {
    type: Boolean,
    default: true,
  },
  lastChecked: {
    type: Date,
    default: Date.now,
  },
});

const Website = mongoose.model("Website", websiteSchema);

export default Website;
