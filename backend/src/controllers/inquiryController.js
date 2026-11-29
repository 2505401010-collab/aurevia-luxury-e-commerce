import { Inquiry } from '../models/Inquiry.js';
import { isDbConnected } from '../config/db.js';

const inMemoryInquiries = [];

export const submitInquiry = async (req, res, next) => {
  try {
    const { inquiryType, clientName, email, phone, maisonHub, message } = req.body;

    if (!clientName || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide client name, private email, and confidential inquiry message'
      });
    }

    const inquiryData = {
      inquiryType: inquiryType || 'Private Client Acquisition',
      clientName,
      email,
      phone: phone || '',
      maisonHub: maisonHub || 'Geneva — Rue du Rhône',
      message,
      status: 'Assigned to Geneva Concierge Desk'
    };

    if (isDbConnected()) {
      try {
        const inquiry = await Inquiry.create(inquiryData);
        return res.status(201).json({
          success: true,
          message: 'Private inquiry transmitted to Geneva Concierge',
          inquiry
        });
      } catch (dbErr) {
        // Fallback
      }
    }

    inMemoryInquiries.push({ id: 'inq-' + Date.now(), ...inquiryData, createdAt: new Date() });

    res.status(201).json({
      success: true,
      message: 'Private inquiry transmitted to Geneva Concierge',
      inquiry: inquiryData
    });
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const inquiries = await Inquiry.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: inquiries.length, inquiries });
    }

    res.json({ success: true, count: inMemoryInquiries.length, inquiries: inMemoryInquiries });
  } catch (error) {
    next(error);
  }
};
