const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2 },
    description: { type: String, trim: true, default: '' },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    category: {
      type: String,
      enum: ['Starter', 'Main Course', 'Dessert', 'Beverage', 'Other'],
      default: 'Other',
    },
    veg: { type: Boolean, default: true },
    source: { type: String, enum: ['manual', 'scraped'], default: 'manual' },
  },
  { timestamps: true }
);

// third argument fixes the collection name to "menu_data"
module.exports = mongoose.model('MenuItem', menuSchema, 'menu_data');
