import mongoose from 'mongoose';

const collectionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  tagline: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  heroImage: {
    type: String,
    required: true
  },
  productIds: [{
    type: String
  }]
}, {
  timestamps: true
});

export const Collection = mongoose.model('Collection', collectionSchema);
