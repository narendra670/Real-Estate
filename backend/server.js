require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const propertyRoutes = require('./routes/properties');
const bookingRoutes = require('./routes/bookings');
const cartRoutes = require('./routes/cart');
const contactRoutes = require('./routes/contacts');

const app = express();

connectDB();

const allowedOrigins = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',') : [];

app.use(cors({
  origin: (origin, callback) => {
    // Allow all origins if FRONTEND_URL is not set, or if origin matches
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Real Estate API is running' });
});

app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/contacts', contactRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
