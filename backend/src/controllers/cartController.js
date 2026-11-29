import { Cart } from '../models/Cart.js';
import { isDbConnected } from '../config/db.js';
import { SEED_PRODUCTS } from '../data/seedData.js';

// In-memory carts store
const inMemoryCarts = new Map();

export const getCart = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';

    if (isDbConnected() && req.user?.id) {
      let cart = await Cart.findOne({ userId: req.user.id });
      if (!cart) {
        cart = await Cart.create({ userId: req.user.id, items: [] });
      }
      return res.json({ success: true, cart });
    }

    const cart = inMemoryCarts.get(identifier) || {
      items: [
        {
          id: 'item-init-1',
          productId: 'royal-noir',
          product: SEED_PRODUCTS[0],
          capacity: '750 ML',
          quantity: 1,
          price: 8999,
          engraving: null
        }
      ],
      giftWrapping: true,
      promoCode: null,
      discountPercent: 0
    };

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    const { productId, capacity, quantity = 1, engraving = null } = req.body;

    const product = SEED_PRODUCTS.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Vessel not found' });
    }

    const chosenCapacity = capacity || product.capacity;
    const engravingKey = engraving ? `${engraving.text}-${engraving.font}-${engraving.placement}` : 'none';
    const itemId = `${productId}-${chosenCapacity}-${engravingKey}`;
    const itemPrice = product.price + (engraving ? 1500 : 0);

    let currentCart = inMemoryCarts.get(identifier) || {
      items: [],
      giftWrapping: true,
      promoCode: null,
      discountPercent: 0
    };

    const existingIndex = currentCart.items.findIndex(i => i.id === itemId);
    if (existingIndex > -1) {
      currentCart.items[existingIndex].quantity += quantity;
    } else {
      currentCart.items.push({
        id: itemId,
        productId,
        product,
        capacity: chosenCapacity,
        quantity,
        price: itemPrice,
        engraving
      });
    }

    inMemoryCarts.set(identifier, currentCart);

    res.json({
      success: true,
      message: `Acquired ${product.name} to private bag`,
      cart: currentCart
    });
  } catch (error) {
    next(error);
  }
};

export const updateQuantity = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    const { itemId, quantity } = req.body;

    let currentCart = inMemoryCarts.get(identifier);
    if (!currentCart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    if (quantity <= 0) {
      currentCart.items = currentCart.items.filter(i => i.id !== itemId);
    } else {
      const item = currentCart.items.find(i => i.id === itemId);
      if (item) item.quantity = quantity;
    }

    inMemoryCarts.set(identifier, currentCart);
    res.json({ success: true, cart: currentCart });
  } catch (error) {
    next(error);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    const { itemId } = req.params;

    let currentCart = inMemoryCarts.get(identifier);
    if (currentCart) {
      currentCart.items = currentCart.items.filter(i => i.id !== itemId);
      inMemoryCarts.set(identifier, currentCart);
    }

    res.json({ success: true, message: 'Vessel removed from acquisition bag', cart: currentCart });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    inMemoryCarts.set(identifier, { items: [], giftWrapping: true, promoCode: null, discountPercent: 0 });
    res.json({ success: true, message: 'Bag emptied' });
  } catch (error) {
    next(error);
  }
};

export const applyPromo = async (req, res, next) => {
  try {
    const { code } = req.body;
    const upper = (code || '').trim().toUpperCase();

    if (['ROYALGOLD', 'AUREVIAVIP', 'GENEVA2026'].includes(upper)) {
      return res.json({
        success: true,
        message: `Privilege courtesy code '${upper}' applied: 10% discount`,
        code: upper,
        discountPercent: 10
      });
    }

    res.status(400).json({
      success: false,
      message: 'Invalid or expired privilege allocation code'
    });
  } catch (error) {
    next(error);
  }
};
