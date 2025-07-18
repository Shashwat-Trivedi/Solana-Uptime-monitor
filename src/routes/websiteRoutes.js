import express from "express";
import { getWebsites, addWebsite, deleteWebsite } from "../controllers/websiteController.js";

const router = express.Router();

router.get("/", getWebsites);
router.post("/", addWebsite);
router.delete("/:id", deleteWebsite);

export default router;
