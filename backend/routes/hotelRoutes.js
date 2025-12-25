import express from "express";
import {
  getAllHotels,
  getHotelsByDestination,
  getTotalPrice,
  bookHotel,
} from "../controllers/hotelController.js";

const router = express.Router();

router.get("/", getAllHotels);
router.get("/destination/:destination", getHotelsByDestination);

router.post("/book/", bookHotel);
router.post("/total-price", getTotalPrice);

export default router;
