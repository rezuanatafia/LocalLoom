const db = require('../db');

const Booking = {
  create: (user_id, res_id, booking_date, booking_time, callback) => {
    const sql = `INSERT INTO bookings (user_id, res_id, booking_date, booking_time, created_at)
    VALUES (?, ?, ?, ?, NOW())`;
    db.query(sql,[user_id, res_id, booking_date, booking_time],callback);
  },

  findByUser: (user_id, callback) => {
    const sql = `
      SELECT 
      b.booking_id,
      DATE_FORMAT(b.booking_date, '%d-%m-%y') AS booking_date,
      b.booking_time,
      r.res_name AS restaurant_name,
      u.first_name,
      u.last_name
      FROM bookings b
      JOIN Restaurants r ON r.res_id = b.res_id
      JOIN users u ON u.user_id = b.user_id
      WHERE b.user_id = ?
      ORDER BY b.booking_date DESC, b.booking_time DESC

      `;
    db.query(sql, [user_id], callback);
  },

  delete: (booking_id, callback) => {
    const sql = `DELETE FROM bookings WHERE booking_id = ?`;
    db.query(sql, [booking_id], callback);
  }
};

module.exports = Booking;