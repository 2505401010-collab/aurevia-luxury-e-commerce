import { Product } from '../models/Product.js';
import { Collection } from '../models/Collection.js';
import { isDbConnected } from '../config/db.js';
import { SEED_PRODUCTS, SEED_COLLECTIONS } from '../data/seedData.js';

export const getProducts = async (req, res, next) => {
  try {
    const { collection, material, search, sort } = req.query;

    if (isDbConnected()) {
      let query = {};

      if (collection && collection !== 'All') {
        query.collectionName = collection;
      }

      if (material && material !== 'All') {
        query.material = { $regex: material, $options: 'i' };
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { subtitle: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      let sortOptions = {};
      if (sort === 'price-low') sortOptions = { price: 1 };
      else if (sort === 'price-high') sortOptions = { price: -1 };

      const products = await Product.find(query).sort(sortOptions);
      if (products.length > 0) {
        return res.json({ success: true, count: products.length, products });
      }
    }

    // In-memory fallback
    let filtered = [...SEED_PRODUCTS];

    if (collection && collection !== 'All') {
      filtered = filtered.filter(p => p.collectionName === collection);
    }

    if (material && material !== 'All') {
      filtered = filtered.filter(p => p.material.toLowerCase().includes(material.toLowerCase()));
    }

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.subtitle.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s)
      );
    }

    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    res.json({
      success: true,
      count: filtered.length,
      products: filtered
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const product = await Product.findOne({ id });
      if (product) {
        return res.json({ success: true, product });
      }
    }

    const fallback = SEED_PRODUCTS.find(p => p.id === id);
    if (!fallback) {
      return res.status(404).json({ success: false, message: 'Vessel specimen not found in Geneva archive' });
    }

    res.json({ success: true, product: fallback });
  } catch (error) {
    next(error);
  }
};

export const getCollections = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const collections = await Collection.find();
      if (collections.length > 0) {
        return res.json({ success: true, count: collections.length, collections });
      }
    }

    res.json({
      success: true,
      count: SEED_COLLECTIONS.length,
      collections: SEED_COLLECTIONS
    });
  } catch (error) {
    next(error);
  }
};
