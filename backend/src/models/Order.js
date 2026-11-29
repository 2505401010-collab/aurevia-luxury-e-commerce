import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  capacity: { type: String, default: '750 ML' },
  image: { type: String },
  engraving: {
    text: String,
    font: String,
    placement: String,
    finish: String
  }
});

const orderSchema = new mongoose.Schema({
  orderSerial: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  items: [orderItemSchema],
  total: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: 'In Dispatch Protocol',
    enum: ['In Dispatch Protocol', 'Handcrafted & Inspected', 'Delivered']
  },
  statusDetail: {
    type: String,
    default: 'White-Glove Courier transit · Assigned concierge dispatch'
  },
  shippingAddress: {
    salutation: { type: String, default: 'Mr.' },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    residence: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
    specialInstructions: { type: String }
  },
  dispatchProtocol: {
    type: String,
    default: 'White-Glove Courier'
  },
  paymentMethod: {
    type: String,
    default: 'Amex / Centurion'
  },
  isDemoOrder: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export const Order = mongoose.model('Order', orderSchema);
