// src/models/Website.js
const mongoose = require("mongoose");

const websiteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  ownerWallet: {
    type: String,
    required: true,
  },
  statusHistory: [
    {
      timestamp: Date,
      isOnline: Boolean,
    },
  ],
});

module.exports = mongoose.model("Website", websiteSchema);
