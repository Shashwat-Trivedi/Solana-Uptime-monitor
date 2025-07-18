// src/controllers/websiteController.js
const Website = require("../models/Website");

const addWebsite = async (req, res) => {
  try {
    const { name, url, ownerWallet } = req.body;
    const website = new Website({ name, url, ownerWallet });
    await website.save();
    res.status(201).json(website);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getWebsites = async (req, res) => {
  try {
    const websites = await Website.find();
    res.json(websites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { addWebsite, getWebsites };
