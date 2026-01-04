const Service = require('../models/Service');

// CREATE Service
exports.createService = async (req, res, next) => {
    try {
        const service = await Service.create(req.body);
        res.status(201).json({ success: true, service });
    } catch (error) {
        next(error);
    }
};

// GET All Services
exports.getAllServices = async (req, res, next) => {
    try {
        const services = await Service.find();
        res.json({ success: true, services });
    } catch (error) {
        next(error);
    }
};

// GET Service by ID
exports.getServiceById = async (req, res, next) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.json({ success: true, service });
    } catch (error) {
        next(error);
    }
};

// UPDATE Service
exports.updateService = async (req, res, next) => {
    try {
        const service = await Service.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({ success: true, service });
    } catch (error) {
        next(error);
    }
};

// DELETE Service
exports.deleteService = async (req, res, next) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Service deleted" });
    } catch (error) {
        next(error);
    }
};
