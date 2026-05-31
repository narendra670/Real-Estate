const express = require('express');
const router = express.Router();
const {
  submitContact,
  getAllContacts,
} = require('../controllers/contactController');

router.route('/')
  .get(getAllContacts)
  .post(submitContact);

module.exports = router;
