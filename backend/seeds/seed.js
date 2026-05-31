require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Property = require('../models/Property');

const properties = [
  {
    title: "Modern 3BHK Apartment in Whitefield",
    description: "A beautiful modern apartment with premium amenities, located in the heart of Whitefield. Features include modular kitchen, spacious living room, and power backup.",
    price: 45000,
    location: "Whitefield, Bangalore",
    area: "1500 sqft",
    bedrooms: 3,
    bathrooms: 2,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    ],
    ownerName: "Rajesh Kumar",
    ownerContact: "+91-9876543210",
    type: "rent",
    category: "apartment",
    status: "available",
    featured: true,
    mapCoordinates: { lat: 12.9716, lng: 77.5946 },
    testimonials: [
      { name: "Priya S.", rating: 5, comment: "Amazing property! Very spacious and well maintained." },
      { name: "Amit R.", rating: 4, comment: "Great location and excellent amenities." },
    ],
  },
  {
    title: "Luxury 4BHK Villa in Electronic City",
    description: "Premium luxury villa with swimming pool, garden, and modern interiors. Located in a gated community with 24/7 security.",
    price: 85000,
    location: "Electronic City, Bangalore",
    area: "3000 sqft",
    bedrooms: 4,
    bathrooms: 4,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    ],
    ownerName: "Sunita Sharma",
    ownerContact: "+91-9988776655",
    type: "rent",
    category: "villa",
    status: "available",
    featured: true,
    mapCoordinates: { lat: 12.8399, lng: 77.6770 },
    testimonials: [
      { name: "Vikram P.", rating: 5, comment: "Best villa in town! Love the pool." },
    ],
  },
  {
    title: "Cozy 2BHK for Rent in Indiranagar",
    description: "Well-maintained 2BHK apartment in a prime location. Close to metro station, schools, and hospitals.",
    price: 28000,
    location: "Indiranagar, Bangalore",
    area: "1100 sqft",
    bedrooms: 2,
    bathrooms: 2,
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
    ],
    ownerName: "Arun Mehra",
    ownerContact: "+91-8877665544",
    type: "rent",
    category: "apartment",
    status: "available",
    featured: false,
    mapCoordinates: { lat: 12.9783, lng: 77.6408 },
    testimonials: [],
  },
  {
    title: "Commercial Office Space in MG Road",
    description: "Prime commercial office space for lease. Open floor plan with glass facade, perfect for startups and corporates.",
    price: 120000,
    location: "MG Road, Bangalore",
    area: "2000 sqft",
    bedrooms: 0,
    bathrooms: 3,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
    ],
    ownerName: "Pradeep Constructions",
    ownerContact: "+91-7766554433",
    type: "sale",
    category: "commercial",
    status: "available",
    featured: true,
    mapCoordinates: { lat: 12.9716, lng: 77.5946 },
    testimonials: [
      { name: "Neha G.", rating: 4, comment: "Excellent commercial property. Great ROI." },
    ],
  },
  {
    title: "Affordable 1BHK Studio Apartment",
    description: "Compact and affordable studio apartment perfect for bachelors. Fully furnished with modern amenities.",
    price: 15000,
    location: "HSR Layout, Bangalore",
    area: "600 sqft",
    bedrooms: 1,
    bathrooms: 1,
    images: [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800",
    ],
    ownerName: "Meera Iyer",
    ownerContact: "+91-6655443322",
    type: "rent",
    category: "apartment",
    status: "available",
    featured: false,
    mapCoordinates: { lat: 12.9116, lng: 77.6389 },
    testimonials: [],
  },
  {
    title: "Plot for Sale in Sarjapur Road",
    description: "Prime residential plot for sale. Corner plot with road access, ideal for building your dream home.",
    price: 6500000,
    location: "Sarjapur Road, Bangalore",
    area: "2400 sqft",
    bedrooms: 0,
    bathrooms: 0,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    ],
    ownerName: "Green Fields Developers",
    ownerContact: "+91-5544332211",
    type: "sale",
    category: "land",
    status: "available",
    featured: false,
    mapCoordinates: { lat: 12.8683, lng: 77.6842 },
    testimonials: [],
  },
  {
    title: "Penthouse with Terrace Garden",
    description: "Stunning penthouse with a private terrace garden and panoramic city views. Premium finishes throughout.",
    price: 95000,
    location: "Koramangala, Bangalore",
    area: "2500 sqft",
    bedrooms: 3,
    bathrooms: 3,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800",
    ],
    ownerName: "Vikramaditya Singh",
    ownerContact: "+91-4433221100",
    type: "rent",
    category: "apartment",
    status: "available",
    featured: true,
    mapCoordinates: { lat: 12.9352, lng: 77.6245 },
    testimonials: [
      { name: "Rohit D.", rating: 5, comment: "Absolutely gorgeous penthouse! The terrace is amazing." },
      { name: "Ananya K.", rating: 5, comment: "Best view in Bangalore!" },
    ],
  },
  {
    title: "Duplex House in Jayanagar",
    description: "Beautiful duplex house with traditional architecture and modern interiors. Large garden and parking space.",
    price: 55000,
    location: "Jayanagar, Bangalore",
    area: "2200 sqft",
    bedrooms: 4,
    bathrooms: 3,
    images: [
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800",
    ],
    ownerName: "Lakshmi Narayan",
    ownerContact: "+91-3322110099",
    type: "rent",
    category: "house",
    status: "available",
    featured: false,
    mapCoordinates: { lat: 12.9252, lng: 77.5938 },
    testimonials: [],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Property.deleteMany({});
    console.log('Cleared existing properties');

    await Property.insertMany(properties);
    console.log('Seeded properties successfully');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
