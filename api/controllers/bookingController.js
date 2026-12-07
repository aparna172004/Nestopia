
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Place = require('../models/Place');

// Release bookings whose payment window has expired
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

// Create a new booking with pending payment
exports.createBookings = async (req, res) => {
  try {
    const userData = req.user;

    const {
      place,
      checkIn,
      checkOut,
      numOfGuests,
      name,
      phone,
    } = req.body;

    if (!place || !checkIn || !checkOut || !numOfGuests || !name || !phone) {
      return res.status(400).json({
        message: 'Please fill all required booking details.',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(place)) {
      return res.status(400).json({
        message: 'Invalid accommodation ID.',
      });
    }

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof phone !== 'string' ||
      !phone.trim()
    ) {
      return res.status(400).json({
        message: 'Please enter a valid name and phone number.',
      });
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        message: 'Please select valid check-in and check-out dates.',
      });
    }

    const guests = Number(numOfGuests);

    if (!Number.isInteger(guests) || guests < 1) {
      return res.status(400).json({
        message: 'Please enter a valid number of guests.',
      });
    }

    const selectedPlace = await Place.findById(place);

    if (!selectedPlace) {
      return res.status(404).json({
        message: 'Accommodation not found.',
      });
    }

    if (guests > selectedPlace.maxGuests) {
      return res.status(400).json({
        message: `Maximum allowed guests: ${selectedPlace.maxGuests}`,
      });
    }

    const nightlyPrice = Number(selectedPlace.price);

    if (!Number.isFinite(nightlyPrice) || nightlyPrice <= 0) {
      return res.status(400).json({
        message: 'Accommodation price is invalid.',
      });
    }

    // Release expired bookings before checking availability
    await releaseExpiredBookings();

    const existingBooking = await Booking.findOne({
      place: selectedPlace._id,
      status: { $in: ['Pending Payment', 'Confirmed'] },
      checkIn: { $lt: endDate },
      checkOut: { $gt: startDate },
      $or: [
        { status: 'Confirmed' },
        {
          status: 'Pending Payment',
          paymentExpiresAt: { $gt: new Date() },
        },
      ],
    });

    if (existingBooking) {
      return res.status(409).json({
        message: 'This accommodation is already booked for the selected dates. Please choose different dates.',
      });
    }

    const numberOfNights = Math.ceil(
      (endDate.getTime() - startDate.getTime()) /
      (1000 * 60 * 60 * 24)
    );

    const totalPrice = numberOfNights * nightlyPrice;

    const booking = await Booking.create({
      user: userData.id,
      place: selectedPlace._id,
      checkIn: startDate,
      checkOut: endDate,
      numOfGuests: guests,
      name: name.trim(),
      phone: phone.trim(),
      price: totalPrice,
      status: 'Pending Payment',
      paymentStatus: 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Booking created. Please complete payment.',
      booking,
    });

  } catch (err) {
    console.error('CREATE BOOKING ERROR:', err);

    return res.status(500).json({
      message: 'Unable to create booking.',
      error: err.message,
    });
  }
};

// Get bookings of logged-in user
exports.getBookings = async (req, res) => {
  try {
    const userData = req.user;

    if (!userData) {
      return res.status(401).json({
        message: 'You are not authorized to access this page!',
      });
    }

    await releaseExpiredBookings();

    const booking = await Booking.find({
      user: userData.id,
    }).populate('place');

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (err) {
    console.error('GET BOOKINGS ERROR:', err);

    return res.status(500).json({
      message: 'Internal server error.',
      error: err.message,
    });
  }
};

// Cancel a booking
exports.cancelBooking = async (req, res) => {
  try {
    const userData = req.user;
    const { id } = req.params;

    if (!userData) {
      return res.status(401).json({
        message: 'Please log in to cancel a booking.',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid booking ID.',
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      user: userData.id,
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found or you are not authorized to cancel it.',
      });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({
        message: 'This booking is already cancelled.',
      });
    }

    booking.status = 'Cancelled';

    if (booking.paymentStatus === 'Pending') {
      booking.paymentStatus = 'Failed';
    }

    await booking.save();

    return res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully.',
      booking,
    });
  } catch (err) {
    console.error('CANCEL BOOKING ERROR:', err);

    return res.status(500).json({
      message: 'Unable to cancel booking.',
      error: err.message,
    });
  }
};

// Process a simulated payment
exports.processDemoPayment = async (req, res) => {
  try {
    const userData = req.user;
    const { id } = req.params;
    const { outcome } = req.body;

    if (!userData) {
      return res.status(401).json({
        message: 'Please log in to continue.',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid booking ID.',
      });
    }

    if (!['success', 'failure'].includes(outcome)) {
      return res.status(400).json({
        message: 'Invalid payment outcome.',
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      user: userData.id,
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found.',
      });
    }

    if (booking.status !== 'Pending Payment') {
      return res.status(400).json({
        message: 'This booking is not awaiting payment.',
      });
    }

    if (!['Pending', 'Failed'].includes(booking.paymentStatus)) {
      return res.status(400).json({
        message: 'Payment has already been processed.',
      });
    }

    // Reject payment if the 15-minute window has expired
    if (
      !booking.paymentExpiresAt ||
      booking.paymentExpiresAt <= new Date()
    ) {
      booking.status = 'Cancelled';
      booking.paymentStatus = 'Failed';
      await booking.save();

      return res.status(400).json({
        message: 'The payment time limit has expired. Please create a new booking.',
      });
    }

    booking.paymentMethod = 'Demo Payment';

    if (outcome === 'success') {
      booking.paymentStatus = 'Paid';
      booking.status = 'Confirmed';
      booking.paidAt = new Date();

      await booking.save();

      return res.status(200).json({
        success: true,
        message: 'Payment successful. Your booking is confirmed!',
        booking,
      });
    }

    booking.paymentStatus = 'Failed';
    await booking.save();

    return res.status(200).json({
      success: false,
      message: 'Payment could not be completed. Please try again before the payment window expires.',
      booking,
    });

  } catch (err) {
    console.error('PAYMENT ERROR:', err);

    return res.status(500).json({
      message: 'Unable to process payment.',
      error: err.message,
    });
  }
};
