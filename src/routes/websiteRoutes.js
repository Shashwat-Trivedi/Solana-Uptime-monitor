// src/routes/websiteRoutes.js
const express = require("express");
const router = express.Router();
const {
  addWebsite,
  getWebsites,
} = require("../controllers/websiteController");

router.post("/add", addWebsite);
router.get("/all", getWebsites);

module.exports = router;
