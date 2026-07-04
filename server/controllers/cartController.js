import Cart from '../models/Cart.js';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, cartItems: [] });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add or update item in cart
// @route   POST /api/cart
// @access  Private
export const syncCart = async (req, res) => {
  try {
    const { cartItems } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    
    if (cart) {
      cart.cartItems = cartItems;
      await cart.save();
    } else {
      cart = await Cart.create({ user: req.user._id, cartItems });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
