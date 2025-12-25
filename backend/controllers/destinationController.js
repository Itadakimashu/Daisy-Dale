import { getAll, getOne, insert, update, remove } from "../config/database.js";

// Get all destinations
export const getAllDestinations = async (req, res) => {
  try {
    const sql = `SELECT name,description,image_url FROM destinations`;
    const destinations = await getAll(sql);

    res.json({
      success: true,
      count: destinations.length,
      data: destinations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch destinations",
      error: error.message,
    });
  }
};
