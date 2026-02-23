import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      email,
      password,
      firstName,
      lastName
    });

    // Generate token
    const token = jwt.sign(
      { 
        _id: user._id, 
        email: user.email, 
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName
      },
      process.env.JWT_SECRET!,
      { expiresIn: (process.env.JWT_EXPIRY || '7d') as any }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: (user as any)._id,
        email: (user as any).email,
        firstName: (user as any).firstName,
        lastName: (user as any).lastName,
        role: (user as any).role
      }
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(error.name === 'ValidationError' ? 400 : 500).json({ 
      message: error.message || 'Server error', 
      error: process.env.NODE_ENV === 'development' ? error : undefined 
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    let loginIdentifier = email;
    if (loginIdentifier === 'admin') loginIdentifier = 'admin@admin.com';

    // Find user
    const user = await User.findOne({ email: loginIdentifier });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { 
        _id: user._id, 
        email: user.email, 
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName
      },
      process.env.JWT_SECRET!,
      { expiresIn: (process.env.JWT_EXPIRY || '7d') as any }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: (user as any)._id,
        email: (user as any).email,
        firstName: (user as any).firstName,
        lastName: (user as any).lastName,
        role: (user as any).role
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: error.message || 'Server error',
      error: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
};
