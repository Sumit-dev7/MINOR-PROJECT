const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: String,
    description: String,
    price: Number,
    image: String,
}, { timestamps: true });

module.exports = mongoose.model('Service', ServiceSchema);
