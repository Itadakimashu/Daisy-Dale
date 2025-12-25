import express from "express";
import {
  createUser,
  loginUser,
  getTransportBookings,
  getHotelBookings,
  getPackageBookings,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.post("/login", loginUser);
router.get("/:id/transport-bookings", getTransportBookings);
router.get("/:id/hotel-bookings", getHotelBookings);
router.get("/:id/package-bookings", getPackageBookings);

export default router;
