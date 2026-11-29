import { Order } from '../models/Order.js';
import { isDbConnected } from '../config/db.js';
import { SEED_PRODUCTS } from '../data/seedData.js';

let inMemoryOrders = [
  {
    orderSerial: "AUR-92841",
    date: "18 November 2026",
    status: "In Dispatch Protocol",
    statusDetail: "Secured Diplomatic Courier transit · Zurich to Mumbai",
    total: 21998,
    isDemoOrder: true,
    items: [
      {
        productId: "titanium-elite",
        name: "The Titanium Elite",
        capacity: "850 ML",
        quantity: 1,
        price: 18499,
        image: SEED_PRODUCTS[4].image,
        engraving: { text: "A. MEHTA", font: "Cinzel Serif", placement: "Collar Ring" }
      },
      {
        productId: "royal-noir",
        name: "The Royal Noir",
        capacity: "750 ML",
        quantity: 1,
        price: 8999,
        image: SEED_PRODUCTS[0].image,
        engraving: null
      }
    ]
  },
  {
    orderSerial: "AUR-81042",
    date: "04 October 2026",
    status: "Delivered",
    statusDetail: "White-Glove Handover at Residence · Geneva",
    total: 12999,
    isDemoOrder: true,
    items: [
      {
        productId: "golden-legacy",
        name: "The Golden Legacy",
        capacity: "750 ML",
        quantity: 1,
        price: 12999,
        image: SEED_PRODUCTS[1].image,
        engraving: { text: "GENEVA 2026", font: "Roman Classic", placement: "Base" }
      }
    ]
  }
];

export const createOrder = async (req, res, next) => {
  try {
    const { items, total, shippingAddress, dispatchProtocol, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cannot create order with an empty acquisition bag' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address) {
      return res.status(400).json({ success: false, message: 'Please provide complete residence delivery details' });
    }

    const orderSerial = `AUR-${Math.floor(10000 + Math.random() * 90000)}`;

    const newOrderData = {
      orderSerial,
      userId: /^[a-f0-9]{24}$/i.test(String(req.user?.id || "")) ? req.user.id : null,
      items: items.map(i => ({
        productId: i.productId || i.product?.id,
        name: i.name || i.product?.name,
        price: i.price,
        quantity: i.quantity,
        capacity: i.capacity,
        image: i.image || i.product?.image,
        engraving: i.engraving
      })),
      total,
      status: 'In Dispatch Protocol',
      statusDetail: `${dispatchProtocol || 'White-Glove Courier'} · Assigned concierge dispatch`,
      shippingAddress,
      dispatchProtocol: dispatchProtocol || 'White-Glove Courier',
      paymentMethod: paymentMethod || 'Amex / Centurion',
      isDemoOrder: true,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    if (!isDbConnected()) {
      return res.status(503).json({ success: false, message: 'Database unavailable. Order not saved. Please try again.' });
    }
    const order = await Order.create(newOrderData);
    return res.status(201).json({ success: true, persisted: true, message: 'Demo order saved in MongoDB', order });
  } catch (error) {
    next(error);
  }
};

export const getOrderHistory = async (req, res, next) => {
  try {
    if (isDbConnected() && req.user?.id) {
      try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        if (orders.length > 0) {
          return res.json({ success: true, count: orders.length, orders });
        }
      } catch (err) {
        // Fallback
      }
    }

    res.json({
      success: true,
      count: inMemoryOrders.length,
      orders: inMemoryOrders
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { serial } = req.params;

    if (isDbConnected()) {
      const order = await Order.findOne({ orderSerial: serial });
      if (order) return res.json({ success: true, order });
    }

    const order = inMemoryOrders.find(o => o.orderSerial === serial);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order record not found in private archive' });
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
