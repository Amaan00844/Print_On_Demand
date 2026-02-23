import { Response } from 'express';
import Design from '../models/Design';
import { AuthRequest } from '../middleware/auth';

// @desc    Save a new design or update existing
// @route   POST /api/designs
// @access  Private
export const saveDesign = async (req: AuthRequest, res: Response) => {
  try {
    const { product, config, previewImage, name, status } = req.body;

    const design = await Design.create({
      user: req.user._id,
      product,
      config,
      previewImage,
      name,
      status: status || 'saved'
    });

    res.status(201).json(design);
  } catch (error: any) {
    console.error('Save design error:', error);
    res.status(400).json({ message: 'Error saving design', error: error.message });
  }
};

// @desc    Get logged in user's designs
// @route   GET /api/designs
// @access  Private
export const getUserDesigns = async (req: AuthRequest, res: Response) => {
  try {
    const designs = await Design.find({ user: req.user._id })
      .populate('product', 'name images basePrice')
      .sort({ updatedAt: -1 });

    res.json(designs);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get design by ID
// @route   GET /api/designs/:id
// @access  Private
export const getDesignById = async (req: AuthRequest, res: Response) => {
  try {
    const design = await Design.findById(req.params.id);

    if (design) {
      // Ensure user owns this design
      if (design.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized' });
      }
      res.json(design);
    } else {
      res.status(404).json({ message: 'Design not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
