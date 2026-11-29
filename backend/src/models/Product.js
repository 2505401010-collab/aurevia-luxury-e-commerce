import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  subtitle: {
    type: String,
    required: true
  },
  tag: {
    type: String,
    default: 'Signature'
  },
  tagType: {
    type: String,
    default: 'emerald'
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number
  },
  capacity: {
    type: String,
    default: '750 ML'
  },
  capacityOptions: [{
    type: String
  }],
  thermalRetention: {
    type: String,
    default: '36H Cold · 24H Hot'
  },
  material: {
    type: String,
    required: true
  },
  collectionName: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 5.0
  },
  reviewsCount: {
    type: Number,
    default: 0
  },
  edition: {
    type: String
  },
  image: {
    type: String,
    required: true
  },
  gallery: [{
    type: String
  }],
  description: {
    type: String,
    required: true
  },
  specs: {
    type: Map,
    of: String
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export const Product = mongoose.model('Product', productSchema);
