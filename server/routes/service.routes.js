const express = require('express');
const router = express.Router();

const svc = require('../controllers/service.controller');
const auth = require('../middleware/auth');  // FIXED IMPORT

// Create service
router.post('/', auth, svc.createService);

// Get all services
router.get('/', svc.getAllServices);

// Get service by ID
router.get('/:id', svc.getServiceById);

// Update service
router.put('/:id', auth, svc.updateService);

// Delete service
router.delete('/:id', auth, svc.deleteService);

module.exports = router;
