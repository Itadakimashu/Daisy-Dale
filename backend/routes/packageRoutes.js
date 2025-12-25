import express from "express";
import {
  getAllPackages,
  insertPakageBooking,
  getPackageById,
} from "../controllers/packageController.js";

const router = express.Router();

router.get("/", getAllPackages);
router.post("/book", insertPakageBooking);
router.get("/:id", getPackageById);

export default router;
