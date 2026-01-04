const express = require('express');
const router = express.Router();

const bookingCtrl = require('../controllers/booking.controller');
const auth = require('../middleware/auth');   // FIXED IMPORT

// Create booking
router.post('/', auth, bookingCtrl.createBooking);

// Get all bookings
router.get('/', auth, bookingCtrl.getAllBookings);

// Get booking by ID
router.get('/:id', auth, bookingCtrl.getBookingById);

// Update booking
router.put('/:id', auth, bookingCtrl.updateBooking);

// Delete booking
router.delete('/:id', auth, bookingCtrl.deleteBooking);

module.exports = router;
