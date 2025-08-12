const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);  // user places order
router.get('/', orderController.getAllOrders);  // admin views orders

module.exports = router;
