import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  inquiryType: {
    type: String,
    required: true,
    enum: [
      'Private Client Acquisition',
      'Bespoke Heraldic Engraving',
      'Flagship Salon Appointment',
      'Diplomatic & Corporate Curation',
      'Annual Re-polishing Service'
    ]
  },
  clientName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  maisonHub: {
    type: String,
    default: 'Geneva — Rue du Rhône'
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'Assigned to Geneva Concierge Desk'
  }
}, {
  timestamps: true
});

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
