
const express = require('express');
const router = express.Router();

const { isLoggedIn } = require('../middlewares/user');

const {
  createBookings,
  getBookings,
  cancelBooking,
  processDemoPayment,
} = require('../controllers/bookingController');

// Get and create bookings
router.route('/')
  .get(isLoggedIn, getBookings)
  .post(isLoggedIn, createBookings);

// Simulated payment
router.post('/:id/pay', isLoggedIn, processDemoPayment);

// Cancel a booking
router.route('/:id')
  .delete(isLoggedIn, cancelBooking);

module.exports = router;
