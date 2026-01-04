const Product = require('../models/Product');

// CREATE product
exports.createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// GET all products
exports.getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.find();
        res.json({ success: true, products });
    } catch (error) {
        next(error);
    }
};

// GET product by ID
exports.getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });

        res.json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// UPDATE product
exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// DELETE product
exports.deleteProduct = async (req, res, next) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        next(error);
    }
};
