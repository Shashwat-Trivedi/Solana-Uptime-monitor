import Website from "../models/Website.js";

export const getWebsites = async (req, res) => {
  try {
    const websites = await Website.find();
    res.json(websites);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch websites" });
  }
};

export const addWebsite = async (req, res) => {
  const { name, url } = req.body;
  if (!name || !url) return res.status(400).json({ message: "Missing fields" });

  try {
    const newSite = new Website({ name, url });
    const saved = await newSite.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to add website" });
  }
};

export const deleteWebsite = async (req, res) => {
  try {
    const deleted = await Website.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
