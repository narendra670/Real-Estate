const express = require('express');
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getSingleBooking,
  updateBookingStatus,
} = require('../controllers/bookingController');

router.route('/')
  .get(getAllBookings)
  .post(createBooking);

router.route('/:id')
  .get(getSingleBooking)
  .patch(updateBookingStatus);

module.exports = router;
