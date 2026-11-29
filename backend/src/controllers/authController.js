import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { isDbConnected } from '../config/db.js';
import { SEED_DEMO_USER } from '../data/seedData.js';

// In-memory fallback user cache when MongoDB is awaiting Atlas credentials
let inMemoryUsers = [{
  _id: 'user-demo-1',
  ...SEED_DEMO_USER
}];

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      tier: user.tier,
      membershipNo: user.membershipNo
    },
    process.env.JWT_SECRET || 'aurevia_luxury_default_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide legal full name, client email, and passphrase' });
    }

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Confidential client dossier already registered with this email' });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        phone: phone || '+41 79 400 8822',
        tier: 'Privilège Membre',
        addresses: [{
          title: 'Primary Residence',
          name,
          street: 'Private Residence',
          city: 'Geneva',
          postalCode: '1204',
          country: 'Switzerland',
          isDefault: true
        }]
      });

      const token = generateToken(user);
      return res.status(201).json({
        success: true,
        message: 'Atelier membership credentials established',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          tier: user.tier,
          membershipNo: user.membershipNo,
          memberSince: user.memberSince,
          addresses: user.addresses
        }
      });
    }

    // In-Memory Fallback
    const existing = inMemoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ success: false, message: 'Confidential client dossier already registered with this email' });
    }

    const newUser = {
      _id: 'user-' + Date.now(),
      name,
      email: email.toLowerCase(),
      phone: phone || '+41 79 400 8822',
      tier: 'Privilège Membre',
      membershipNo: `AUR-${Math.floor(1000 + Math.random() * 9000)}-CH`,
      memberSince: new Date().getFullYear().toString(),
      addresses: [{
        title: 'Primary Residence',
        name,
        street: 'Private Residence',
        city: 'Paris',
        postalCode: '75001',
        country: 'France',
        isDefault: true
      }]
    };
    inMemoryUsers.push(newUser);

    const token = generateToken(newUser);
    res.status(201).json({
      success: true,
      message: 'Atelier membership credentials established',
      token,
      user: newUser
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and passphrase' });
    }

    if (isDbConnected()) {
      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials. Access to private salon denied.' });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials. Access to private salon denied.' });
      }

      const token = generateToken(user);
      return res.json({
        success: true,
        message: 'Welcome to Maison AUREVIA',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          tier: user.tier,
          membershipNo: user.membershipNo,
          memberSince: user.memberSince,
          addresses: user.addresses
        }
      });
    }

    // In-memory demo login
    const found = inMemoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || {
      _id: 'user-demo-1',
      name: email.split('@')[0].replace(/[\._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Valued Client',
      email: email.toLowerCase(),
      phone: '+41 79 400 8822',
      tier: 'Privilège Or',
      membershipNo: 'AUR-8829-CH',
      memberSince: '2024',
      addresses: SEED_DEMO_USER.addresses
    };

    const token = generateToken(found);
    return res.json({
      success: true,
      message: 'Welcome to Maison AUREVIA (Demo Mode)',
      token,
      user: found
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    if (isDbConnected() && req.user.id) {
      const user = await User.findById(req.user.id);
      if (user) {
        return res.json({ success: true, user });
      }
    }
    return res.json({ success: true, user: req.user });
  } catch (error) {
    next(error);
  }
};

export const addAddress = async (req, res, next) => {
  try {
    const { title, name, street, city, postalCode, country } = req.body;
    if (!name || !street || !city) {
      return res.status(400).json({ success: false, message: 'Please provide all residence location fields' });
    }

    const newAddr = {
      title: title || 'Registered Estate',
      name,
      street,
      city,
      postalCode: postalCode || '',
      country: country || 'Switzerland',
      isDefault: false
    };

    if (isDbConnected() && req.user.id) {
      const user = await User.findById(req.user.id);
      if (user) {
        user.addresses.push(newAddr);
        await user.save();
        return res.json({ success: true, message: 'Residence saved to client dossier', addresses: user.addresses });
      }
    }

    res.json({ success: true, message: 'Residence saved to client dossier', address: newAddr });
  } catch (error) {
    next(error);
  }
};
