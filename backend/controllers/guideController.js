import { getAll, getOne, insert, update, remove } from "../config/database.js";
export const getGuide = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `SELECT * FROM tour_guides tg
    join users u ON
    tg.user_id = u.user_id
    WHERE guide_id = ?
    ORDER BY rating DESC 
    `;
    const result = await getOne(sql, [id]);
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
export const getAllGuides = async (req, res) => {
  try {
    const sql = `SELECT * FROM tour_guides tg
    join users u ON
    tg.user_id = u.user_id
    ORDER BY rating DESC`;
    const result = await getAll(sql);
    res.json({
      success: true,
      count: result.length,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const hireGuide = async (req, res) => {
  try {
    const { user_id, guide_id, hire_date, special_requests } = req.body;
    console.log("Hiring Guide:", req.body);
    const sql = `INSERT INTO hire_tour_guide (user_id, guide_id, hire_date, special_requests)
      VALUES (?, ?, ?, ?)`;
    const result = await insert(sql, [
      user_id,
      guide_id,
      hire_date,
      special_requests,
    ]);

    res.status(201).json({
      success: true,
      message: "Guide hired successfully",
      data: { hire_id: result.insertId },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const isAvailable = async (req, res) => {
  try {
    const { id, hire_date } = req.params;
    console.log(
      "Checking availability for Guide ID:",
      id,
      "on Date:",
      hire_date
    );
    const sql = `SELECT COUNT(*) as count FROM hire_tour_guide
      WHERE guide_id = ? AND hire_date = ?`;
    const result = await getAll(sql, [id, hire_date]);
    console.log("Availability Check Result:", result);
    res.json({
      success: true,
      data: { isAvailable: result[0].count === 0 ? true : false },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
