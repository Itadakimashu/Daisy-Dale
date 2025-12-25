import { getAll, getOne, insert, update, remove } from "../config/database.js";

export const getTransportationByType = async (req, res) => {
  try {
    const { type } = req.params;
    console.log("Fetching transportation of type:", type);
    const params = [];
    let sql = `
    SELECT transport_id, operator_name,
    type, d1.name as from_location, d2.name as to_location, departure_time,
    arrival_time, price
    FROM transportation
    join destinations d1 on transportation.from = d1.destination_id
    join destinations d2 on transportation.to = d2.destination_id
    WHERE type = ?`;

    const transportation = await getAll(sql, [type]);

    res.json({
      success: true,
      count: transportation.length,
      data: transportation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch transportation",
      error: error.message,
    });
  }
};

export const getTransportationByDestination = async (req, res) => {
  try {
    const { type, from, to } = req.params;
    console.log("Searching transportation:", type, from, to);
    let sql = `SELECT t.*, d1.name as from_location, d2.name as to_location
      FROM transportation t
      join destinations d1 on t.from = d1.destination_id
      join destinations d2 on t.to = d2.destination_id
      WHERE t.type = ? AND d1.name = ? AND d2.name = ?`;

    const transportation = await getAll(sql, [type, from, to]);
    res.json({
      success: true,
      count: transportation.length,
      data: transportation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTransportationById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching transportation with ID:", id);
    const sql = `SELECT transport_id, operator_name,
    type, d1.name as from_location, d2.name as to_location, departure_time,
    arrival_time, price,total_seats
    FROM transportation
    join destinations d1 on transportation.from = d1.destination_id
    join destinations d2 on transportation.to = d2.destination_id
    WHERE transport_id = ?`;
    const transportation = await getOne(sql, [id]);

    res.json({
      success: true,
      data: transportation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const insertTransportationBooking = async (req, res) => {
  try {
    const bookingData = req.body;
    console.log("Booking Data:", bookingData);
    const sql = `INSERT INTO transport_bookings 
      (transport_id, user_id, journey_date, num_passengers)
      VALUES (?, ?, ?, ?)`;
    const result = await insert(sql, [
      bookingData.transport_id,
      bookingData.user_id,
      bookingData.journey_date,
      bookingData.num_passengers,
    ]);
    res.status(201).json({
      success: true,
      message: "Transportation booking created successfully",
      bookingId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    console.error("Error inserting transportation booking:", error.message);
  }
};

export const getAvailableSeats = async (req, res) => {
  try {
    const { id, journey_date } = req.params;
    console.log(id, journey_date);
    const sql = `
SELECT 
  t.total_seats - COALESCE(SUM(tb.num_passengers), 0) AS available_seats
FROM transportation t
LEFT JOIN transport_bookings tb
  ON t.transport_id = tb.transport_id
  AND tb.journey_date = ?
WHERE t.transport_id = ?
GROUP BY t.transport_id;
`;
    const result = await getOne(sql, [journey_date, id]);
    console.log(result);
    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error fetching available seats:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
