const express = require('express');
const router = express.Router();

const prodCtrl = require('../controllers/product.controller');
const auth = require('../middleware/auth');

router.post('/', auth, prodCtrl.createProduct);
router.get('/', prodCtrl.getAllProducts);
router.get('/:id', prodCtrl.getProductById);
router.put('/:id', auth, prodCtrl.updateProduct);
router.delete('/:id', auth, prodCtrl.deleteProduct);

module.exports = router;
