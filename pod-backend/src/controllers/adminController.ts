import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Order from '../models/Order';
import User from '../models/User';
import Product from '../models/Product';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req: AuthRequest, res: Response) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'customer' });
    const totalProducts = await Product.countDocuments();
    
    // Revenue calculations
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    const orders = await Order.find({ isPaid: true });
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    const weekOrders = orders.filter(o => new Date(o.createdAt) >= startOfWeek);
    const monthOrders = orders.filter(o => new Date(o.createdAt) >= startOfMonth);
    const yearOrders = orders.filter(o => new Date(o.createdAt) >= startOfYear);

    const weeklyRevenue = weekOrders.reduce((acc, o) => acc + o.totalPrice, 0);
    const monthlyRevenue = monthOrders.reduce((acc, o) => acc + o.totalPrice, 0);
    const yearlyRevenue = yearOrders.reduce((acc, o) => acc + o.totalPrice, 0);

    // Customer purchase summary
    const customerStats = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: {
          _id: '$user',
          totalSpent: { $sum: '$totalPrice' },
          orderCount: { $sum: 1 },
          productCount: { $sum: { $size: '$items' } }
      }},
      { $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userInfo'
      }},
      { $unwind: '$userInfo' },
      { $project: {
          _id: 1,
          totalSpent: 1,
          orderCount: 1,
          productCount: 1,
          name: { $concat: ['$userInfo.firstName', ' ', '$userInfo.lastName'] },
          email: '$userInfo.email'
      }},
      { $sort: { totalSpent: -1 } }
    ]);

    res.json({
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue,
      analytics: {
        weeklyRevenue,
        monthlyRevenue,
        yearlyRevenue
      },
      customerStats
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all orders (admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({}).populate('user', 'firstName lastName email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
