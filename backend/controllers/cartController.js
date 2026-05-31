const Cart = require('../models/Cart');
const Property = require('../models/Property');

exports.getCart = async (req, res) => {
  try {
    const { sessionId } = req.query;
    let cart = await Cart.findOne({ sessionId }).populate('items.property');
    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
    }
    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { sessionId, propertyId } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }

    let cart = await Cart.findOne({ sessionId });
    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
    }

    const exists = cart.items.find(item => item.property.toString() === propertyId);
    if (exists) {
      return res.status(400).json({ success: false, message: 'Property already in cart' });
    }

    cart.items.push({ property: propertyId });
    await cart.save();
    await cart.populate('items.property');

    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { sessionId, propertyId } = req.body;
    const cart = await Cart.findOne({ sessionId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.property.toString() !== propertyId);
    await cart.save();
    await cart.populate('items.property');

    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const cart = await Cart.findOne({ sessionId });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
