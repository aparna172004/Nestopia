
const express = require('express');
const router = express.Router();

const { isLoggedIn, isAdmin } = require('../middlewares/user');

const {
  getDashboardStats,
  getAllUsers,
  getAllProperties,
  getAllBookings,
  cancelBookingByAdmin,
} = require('../controllers/adminController');

// Dashboard Statistics
router.get('/stats', isLoggedIn, isAdmin, getDashboardStats);

// All Registered Users
router.get('/users', isLoggedIn, isAdmin, getAllUsers);

// All Properties
router.get('/properties', isLoggedIn, isAdmin, getAllProperties);

// All Bookings
router.get('/bookings', isLoggedIn, isAdmin, getAllBookings);

// Cancel Booking by Admin
router.patch(
  '/bookings/:id/cancel',
  isLoggedIn,
  isAdmin,
  cancelBookingByAdmin
);

module.exports = router;
