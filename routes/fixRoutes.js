// routes/fixRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.put('/fix-image-paths', async (req, res) => {
  try {
    const products = await Product.find({});
    let updatedCount = 0;

    for (const p of products) {
      if (!p.imageURL.startsWith('uploads/')) {
        p.imageURL = 'uploads/' + p.imageURL;
        await p.save();
        updatedCount++;
      }
    }

    res.json({ message: `✅ Updated ${updatedCount} product(s)` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
