const Booking = require('../models/Booking');

exports.createBooking = (req, res) => {
  const { user_id, res_id, booking_date, booking_time } = req.body;
  if (!user_id || !res_id || !booking_date || !booking_time) {
    return res.status(400).json({ error: 'Missing booking data' });
  }

    Booking.create(
    user_id,
    res_id,
    booking_date,
    booking_time,
    (err, result) => {
      if (err) {
        console.error("Booking insert failed:", err);
        return res.status(500).json({ error: 'Server error' });
      }

      res.status(201).json({
        message: 'Booking created',
        booking_id: result.insertId
      });
    }
  );
};

exports.getUserBookings = (req, res) => {
  const { user_id } = req.params;
  Booking.findByUser(user_id, (err, rows) => {
    if (err) {
      console.error("failed to load bookings", err); // ✅ log the actual error
      return res.status(500).json({ error: 'Server error' });
    }
    res.json({ bookings: rows });
  });
};

exports.deleteBooking = (req, res) => {
  const { booking_id } = req.params;
  Booking.delete(booking_id, (err, result) => {
    if (err) return res.status(500).json({ error: 'Server error' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted' });
  });
};