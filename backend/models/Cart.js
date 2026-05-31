const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  items: [{
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  sessionId: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Cart', cartSchema);
