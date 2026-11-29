import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  productId: { type: String, required: true },
  capacity: { type: String, default: '750 ML' },
  quantity: { type: Number, required: true, min: 1, default: 1 },
  price: { type: Number, required: true },
  engraving: {
    text: String,
    font: String,
    placement: String,
    finish: String
  }
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  guestId: {
    type: String,
    default: null
  },
  items: [cartItemSchema],
  giftWrapping: {
    type: Boolean,
    default: true
  },
  promoCode: {
    type: String,
    default: null
  },
  discountPercent: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export const Cart = mongoose.model('Cart', cartSchema);
