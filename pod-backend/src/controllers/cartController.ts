import { Response } from 'express';
import Cart from '../models/Cart';
import { AuthRequest } from '../middleware/auth';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name images basePrice')
      .populate('items.design', 'name previewImage');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });
    }

    res.json(cart);
  } catch (error: any) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, designId, quantity, price } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [], totalPrice: 0 });
    }

    // Check if item already exists with the same product and design
    const itemIndex = cart.items.findIndex(item => 
      item.product.toString() === productId && 
      (item.design?.toString() === designId || (!item.design && !designId))
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, design: designId, quantity, price });
    }

    await cart.save();
    
    // Populate for response
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    res.status(201).json(cart);
  } catch (error: any) {
    console.error('Add to cart error:', error);
    res.status(400).json({ message: 'Error adding to cart', error: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item._id?.toString() !== req.params.itemId);
    
    await cart.save();
    
    // Populate for response
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
// @desc    Update cart item quantity
// @route   PATCH /api/cart/:itemId
// @access  Private
export const updateCartItem = async (req: AuthRequest, res: Response) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.find(item => item._id?.toString() === req.params.itemId);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    item.quantity = quantity;
    
    await cart.save();
    
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
