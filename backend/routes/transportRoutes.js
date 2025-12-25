import express from "express";
import {
  getTransportationByDestination,
  getTransportationByType,
  getTransportationById,
  insertTransportationBooking,
  getAvailableSeats,
} from "../controllers/transportController.js";

const router = express.Router();

router.get("/type/:type", getTransportationByType);
router.get("/search/:type/:from/:to", getTransportationByDestination);
router.get("/:id", getTransportationById);
router.post("/book", insertTransportationBooking);
router.get("/:id/:journey_date", getAvailableSeats);

export default router;
