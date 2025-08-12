const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const Product=require('../models/Product')

// Define routes for products

router.get('/fix', async (req, res) => {
  try {
    const products = await Product.find();
    let updatedCount = 0;

    for (let product of products) {
      if (product.imageURL.includes('//')) {
        product.imageURL = product.imageURL.replace(/\/+/g, '/'); // normalize slashes
        await product.save();
        updatedCount++;
      } else if (!product.imageURL.startsWith('uploads/')) {
        product.imageURL = `uploads/${product.imageURL}`;
        await product.save();
        updatedCount++;
      }
    }

    res.json({ message: '✅ Image URLs fixed successfully', updatedCount });
  } catch (err) {
    res.status(500).json({ message: 'Fix failed', error: err.message });
  }
});

router.route('/')
    .get(productController.getProducts)
    .post(productController.createProduct);

router.route('/:id')
    .get(productController.getProductById)
    .put(productController.updateProduct)
    .delete(productController.deleteProduct);

    router.post('/:id/reviews', productController.addReview);       // Add review to a product
router.get('/:id/reviews', productController.getReviews); 





module.exports = router;
