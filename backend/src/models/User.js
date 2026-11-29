import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema({
  title: { type: String, default: 'Primary Residence' },
  name: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  postalCode: { type: String, required: true },
  country: { type: String, required: true },
  isDefault: { type: Boolean, default: false }
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide legal full name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide private client email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid client email address']
  },
  password: {
    type: String,
    required: [true, 'Please provide client passphrase'],
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    default: '+41 79 400 8822'
  },
  tier: {
    type: String,
    default: 'Privilège Or',
    enum: ['Privilège Membre', 'Privilège Or', 'Haute Joaillerie Patron']
  },
  membershipNo: {
    type: String,
    unique: true,
    default: () => `AUR-${Math.floor(1000 + Math.random() * 9000)}-CH`
  },
  memberSince: {
    type: String,
    default: () => new Date().getFullYear().toString()
  },
  addresses: [addressSchema]
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password helper
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model('User', userSchema);
