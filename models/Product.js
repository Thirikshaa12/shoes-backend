const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    original_price: {
        type: Number,
    },
    discount_percentage: {
        type: Number,
    },
    category: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ['Male', 'Female', 'Unisex'],
    },
    rating: {
        type: Number,
        default: 0,
    },
    color: {
        type: String,
    },
    reviews: [
  {
    username: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }
],
    imageURL: {
        type: String,
        required: true,
    }
}, {
    timestamps: true // Adds createdAt and updatedAt timestamps
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;