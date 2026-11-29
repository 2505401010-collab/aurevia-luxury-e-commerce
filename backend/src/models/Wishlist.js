import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  guestId: {
    type: String,
    default: null
  },
  productIds: [{
    type: String,
    required: true
  }]
}, {
  timestamps: true
});

export const Wishlist = mongoose.model('Wishlist', wishlistSchema);
