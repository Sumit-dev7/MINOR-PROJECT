const Booking = require('../models/Booking');

// CREATE booking
exports.createBooking = async (req, res, next) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json({ success: true, booking });
    } catch (error) {
        next(error);
    }
};

// GET all bookings
exports.getAllBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find();
        res.json({ success: true, bookings });
    } catch (error) {
        next(error);
    }
};

// GET booking by ID
exports.getBookingById = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking)
            return res.status(404).json({ message: "Booking not found" });

        res.json({ success: true, booking });
    } catch (error) {
        next(error);
    }
};

// UPDATE booking
exports.updateBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({ success: true, booking });
    } catch (error) {
        next(error);
    }
};

// DELETE booking
exports.deleteBooking = async (req, res, next) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Booking deleted" });
    } catch (error) {
        next(error);
    }
};
