import { Wishlist } from '../models/Wishlist.js';
import { isDbConnected } from '../config/db.js';
import { SEED_PRODUCTS } from '../data/seedData.js';

const inMemoryWishlists = new Map();

export const getWishlist = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    const productIds = inMemoryWishlists.get(identifier) || ['crystal-royale', 'titanium-elite'];

    const items = SEED_PRODUCTS.filter(p => productIds.includes(p.id));

    res.json({
      success: true,
      count: items.length,
      productIds,
      items
    });
  } catch (error) {
    next(error);
  }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const identifier = req.user?.id || req.headers['x-guest-id'] || 'default-guest';
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID required' });
    }

    let productIds = inMemoryWishlists.get(identifier) || ['crystal-royale', 'titanium-elite'];
    const exists = productIds.includes(productId);

    if (exists) {
      productIds = productIds.filter(id => id !== productId);
    } else {
      productIds.push(productId);
    }

    inMemoryWishlists.set(identifier, productIds);

    const product = SEED_PRODUCTS.find(p => p.id === productId);
    const name = product ? product.name : 'Vessel';

    res.json({
      success: true,
      message: exists ? `Removed ${name} from private curation` : `Added ${name} to private curation`,
      isWishlisted: !exists,
      productIds
    });
  } catch (error) {
    next(error);
  }
};
