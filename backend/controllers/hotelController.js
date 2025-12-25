import { getAll, getOne, insert, update } from "../config/database.js";

// Get all hotels with filters
export const getAllHotels = async (req, res) => {
  try {
    let sql = `
      SELECT h.*, d.name as destination_name, d.location 
      FROM hotels h
      INNER JOIN destinations d ON h.destination_id = d.destination_id
      ORDER BY h.rating DESC, h.price_per_night ASC
    `;

    const hotels = await getAll(sql);
    res.json({
      success: true,
      count: hotels.length,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch hotels",
      error: error.message,
    });
  }
};

// Get hotels by destination
export const getHotelsByDestination = async (req, res) => {
  try {
    const { destination } = req.params;

    const sql = `SELECT h.*, d.name as destination_name, d.location 
      FROM hotels h
      INNER JOIN destinations d ON h.destination_id = d.destination_id
      WHERE d.name = ?
      ORDER BY h.rating DESC, h.price_per_night ASC`;

    const hotels = await getAll(sql, [destination]);
    res.json({
      success: true,
      count: hotels.length,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch hotels by destination",
      error: error.message,
    });
  }
};

export const bookHotel = async (req, res) => {
  const {
    user_id,
    hotel_id,
    check_in_date,
    check_out_date,
    num_rooms,
    num_guests,
    special_requests,
  } = req.body;
  try {
    const sql = `
      INSERT INTO hotel_bookings
      (user_id, hotel_id, check_in_date, check_out_date, num_rooms,num_guests, special_requests)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    console.log("Booking params:", req.body);
    const result = await insert(sql, [
      user_id,
      hotel_id,
      check_in_date,
      check_out_date,
      num_rooms,
      num_guests,
      special_requests,
    ]);
    console.log("Booking result:", result);
    res.json({
      success: true,
      message: "Hotel booked successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTotalPrice = async (req, res) => {
  const { hotel_id, check_in_date, check_out_date, num_rooms } = req.body;
  try {
    const sql = ` SELECT 
    price_per_night *DATEDIFF("?", "?") * ${num_rooms} AS total_price
  FROM hotels
  WHERE hotel_id = ?`;
    const result = await getOne(sql, [check_out_date, check_in_date, hotel_id]);
    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
