const express = require('express');
const router = express.Router();
const bookingsController = require('../controllers/bookingsController');

router.post('/', bookingsController.createBooking);
router.get('/:user_id', bookingsController.getUserBookings);
router.delete('/:booking_id', bookingsController.deleteBooking);

module.exports = router;