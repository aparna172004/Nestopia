
const User = require('../models/User');
const Place = require('../models/Place');
const Booking = require('../models/Booking');

// Release expired unpaid bookings
const releaseExpiredBookings = async () => {
  await Booking.updateMany(
    {
      status: 'Pending Payment',
      paymentStatus: { $in: ['Pending', 'Failed'] },
      paymentExpiresAt: { $lte: new Date() },
    },
    {
      $set: {
        status: 'Cancelled',
        paymentStatus: 'Failed',
      },
    }
  );
};

// Get Admin Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    // Update expired bookings before calculating statistics
    await releaseExpiredBookings();

    const [
      totalUsers,
      totalPlaces,
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      revenueData,
    ] = await Promise.all([
      User.countDocuments(),
      Place.countDocuments(),
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'Confirmed' }),
      Booking.countDocuments({ status: 'Cancelled' }),
      Booking.aggregate([
        {
          $match: {
            status: 'Confirmed',
            paymentStatus: 'Paid',
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$price' },
          },
        },
      ]),
    ]);

    const totalRevenue = revenueData.length
      ? revenueData[0].totalRevenue
      : 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalPlaces,
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        totalRevenue,
      },
    });
  } catch (error) {
    console.error('ADMIN DASHBOARD ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics',
    });
  }
};

// Get All Registered Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ _id: -1 });

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error('GET ALL USERS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch users',
    });
  }
};

// Get All Properties
exports.getAllProperties = async (req, res) => {
  try {
    const properties = await Place.find()
      .populate('owner', 'name email')
      .sort({ _id: -1 });

    return res.status(200).json({
      success: true,
      properties,
    });
  } catch (error) {
    console.error('GET ALL PROPERTIES ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch properties',
    });
  }
};

// Get All Bookings (Admin Only)
exports.getAllBookings = async (req, res) => {
  try {
    await releaseExpiredBookings();

    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('place', 'title address photos')
      .sort({ _id: -1 });

    return res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error('GET ALL BOOKINGS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch all bookings',
    });
  }
};

// Admin Cancel Booking
exports.cancelBookingByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This booking is already cancelled',
      });
    }

    booking.status = 'Cancelled';

    if (booking.paymentStatus === 'Pending') {
      booking.paymentStatus = 'Failed';
    }

    await booking.save();

    return res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully by admin',
      booking,
    });
  } catch (error) {
    console.error('ADMIN CANCEL BOOKING ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to cancel booking',
    });
  }
};
