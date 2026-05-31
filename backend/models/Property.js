const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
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
  location: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  bedrooms: {
    type: Number,
    required: true,
  },
  bathrooms: {
    type: Number,
    required: true,
  },
  images: [{
    type: String,
  }],
  ownerName: {
    type: String,
    required: true,
  },
  ownerContact: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['rent', 'sale'],
    required: true,
  },
  category: {
    type: String,
    enum: ['house', 'apartment', 'villa', 'commercial', 'land'],
    default: 'house',
  },
  status: {
    type: String,
    enum: ['available', 'booked', 'sold'],
    default: 'available',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  mapCoordinates: {
    lat: { type: Number },
    lng: { type: Number },
  },
  testimonials: [{
    name: { type: String },
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String },
    date: { type: Date, default: Date.now },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Property', propertySchema);
