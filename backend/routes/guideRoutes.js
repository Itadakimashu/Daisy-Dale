import express from "express";
import {
  getAllGuides,
  getGuide,
  hireGuide,
  isAvailable,
} from "../controllers/guideController.js";

const router = express.Router();

router.get("/", getAllGuides);
router.get("/:id", getGuide);
router.get("/:id/:hire_date", isAvailable);
router.post("/hire", hireGuide);

export default router;
