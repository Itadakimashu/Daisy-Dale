import { getAll, getOne, insert, update, remove } from "../config/database.js";

export const getAllPackages = async (req, res) => {
  try {
    let sql = `
      SELECT tp.*, d.name as destination_name, d.location
      FROM tour_packages tp
      INNER JOIN destinations d ON tp.destination_id = d.destination_id
      ORDER BY tp.price_per_person ASC
    `;

    const packages = await getAll(sql);

    res.json({
      success: true,
      count: packages.length,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch packages",
      error: error.message,
    });
  }
};

export const getPackageById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `
      SELECT tp.*, d.name as destination_name, d.location
      FROM tour_packages tp
      INNER JOIN destinations d ON tp.destination_id = d.destination_id
      WHERE tp.package_id = ?
    `;
    const packageData = await getOne(sql, [id]);
    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }
    res.json({
      success: true,
      data: packageData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch package",
      error: error.message,
    });
  }
};

export const insertPakageBooking = async (req, res) => {
  try {
    const { package_id, user_id, start_date, num_people } = req.body;

    console.log("Received booking data:", req.body);
    const sql = `INSERT INTO package_bookings (package_id, user_id, start_date, num_people)
       VALUES (?, ?, ?, ?)`;
    const result = await insert(sql, [
      package_id,
      user_id,
      start_date,
      num_people,
    ]);

    res.json({
      success: true,
      message: "Package booking inserted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to insert package booking",
      error: error.message,
    });
  }
};
