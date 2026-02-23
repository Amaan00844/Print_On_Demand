import { Response } from 'express';
import Product from '../models/Product';
import Review from '../models/Review';
import { AuthRequest } from '../middleware/auth';

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
export const createProductReview = async (req: AuthRequest, res: Response) => {
  const { rating, comment } = req.body;

  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = await Review.findOne({
        user: req.user._id,
        product: req.params.id,
      });

      if (alreadyReviewed) {
        res.status(400).json({ message: 'Product already reviewed' });
        return;
      }

      const review = new Review({
        name: `${req.user.firstName} ${req.user.lastName}`,
        rating: Number(rating),
        comment,
        user: req.user._id,
        product: req.params.id,
      });

      await review.save();

      // Update product rating
      const reviews = await Review.find({ product: req.params.id });
      if (!product.ratings) {
        product.ratings = { average: 0, count: 0 };
      }
      product.ratings.count = reviews.length;
      product.ratings.average = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

      await product.save();
      res.status(201).json({ message: 'Review added' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
