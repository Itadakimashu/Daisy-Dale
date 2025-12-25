import { getAll, getOne, insert } from "../config/database.js";

export const createUser = async (req, res) => {
  try {
    const { full_name, email, phone, password, role } = req.body;
    const result = await insert(
      `INSERT INTO users (full_name, email, phone, password_hash, role) 
       VALUES (?, ?, ?, ?, ?)`,
      [full_name, email, phone, password, role]
    );

    res.status(201).json({
      success: true,
      message: "User created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getOne(
      "SELECT user_id, full_name, email, phone, role, password_hash FROM users WHERE email = ?",
      [email]
    );
    if (!user || user.password_hash !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    res.json({
      success: true,
      message: "Login successful",
      data: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};

export const getTransportBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `
      SELECT t.operator_name, d1.name as from_location, d2.name as to_location, 
      t.departure_time, t.arrival_time, t.type,
      tb.journey_date,tb.num_passengers,t.price,t.price * tb.num_passengers as total_price
      FROM transport_bookings tb 
      join transportation t on 
      t.transport_id = tb.transport_id 
      join destinations d1 on t.from = d1.destination_id
      join destinations d2 on t.to = d2.destination_id
      where tb.user_id = ?
      order by tb.journey_date desc`;
    const bookings = await getAll(sql, [id]);
    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getHotelBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `SELECT hb.booking_id,h.name as hotel_name, h.address, h.rating,hb.check_in_date, hb.check_out_date,
                hb.num_rooms,hb.num_guests,h.price_per_night * hb.num_rooms * DATEDIFF(hb.check_out_date, hb.check_in_date) as total_price, hb.special_requests
                FROM hotel_bookings hb 
                join hotels h ON
                hb.hotel_id = h.hotel_id
                where hb.user_id = ?
                order by hb.check_in_date desc
`;
    const bookings = await getAll(sql, [id]);
    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPackageBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `SELECT p.package_id, p.name as package_name , 
    d.name as destination, p.description,pb.start_date,pb.num_people, 
    p.price_per_person, p.price_per_person * pb.num_people as total_price
    FROM package_bookings pb
    join tour_packages p ON
    p.package_id = pb.package_id
    join destinations d ON
    d.destination_id = p.destination_id
    where pb.user_id = ?
    order by pb.start_date desc`;

    const bookings = await getAll(sql, [id]);
    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
