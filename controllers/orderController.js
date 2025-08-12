const Order = require('../models/Order');
const mongoose=require('mongoose')

exports.createOrder = async (req, res) => {
  try {
    console.log("📥 Incoming order payload:", req.body);

    const { products, username, userEmail, total } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Products array is required.' });
    }
    if (!username || !userEmail || !total) {
      return res.status(400).json({ message: 'Username, email, and total are required.' });
    }

    for (let item of products) {
      if (!item.productId || !mongoose.Types.ObjectId.isValid(item.productId)) {
        return res.status(400).json({ message: `Invalid productId: ${item.productId}` });
      }
    }

    const newOrder = new Order({ products, username, userEmail, total });
    await newOrder.save();

    console.log("✅ Order saved:", newOrder);
    res.status(201).json({ message: 'Order placed successfully' });
  } catch (err) {
    console.error("❌ Server Error while placing order:", err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('products.productId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
