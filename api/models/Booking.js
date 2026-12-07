
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  place: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Place',
    required: true,
  },

  checkIn: {
    type: Date,
    required: true,
  },

  checkOut: {
    type: Date,
    required: true,
  },

  numOfGuests: {
    type: Number,
    required: true,
    min: 1,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  phone: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 1,
  },

  status: {
    type: String,
    enum: ['Pending Payment', 'Confirmed', 'Cancelled'],
    default: 'Pending Payment',
  },

  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending',
  },

  paymentMethod: {
    type: String,
    enum: ['Demo Payment', ''],
    default: '',
  },

  paidAt: {
    type: Date,
    default: null,
  },

  // Payment must be completed within 15 minutes.
  paymentExpiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 15 * 60 * 1000),
  },
});

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
