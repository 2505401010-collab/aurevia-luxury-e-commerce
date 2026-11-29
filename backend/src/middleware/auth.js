import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'aurevia_luxury_default_secret');
      
      // If DB is connected, fetch from DB
      try {
        const found = await User.findById(decoded.id).select('-password');
        if (found) {
          req.user = found;
          return next();
        }
      } catch (err) {
        // Fallback for demo in-memory mode
      }

      // If user decoded payload exists, attach to req
      req.user = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Client credentials unverified or expired. Access denied.'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Client session token missing. Please sign in to the Maison.'
    });
  }
};

export const optionalAuth = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'aurevia_luxury_default_secret');
      req.user = decoded;
    } catch (err) {
      // Ignore token failure for guest routes
    }
  }
  next();
};
