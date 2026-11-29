import express from 'express';
import { getCart, addToCart, updateQuantity, removeFromCart, clearCart, applyPromo } from '../controllers/cartController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(optionalAuth);

router.get('/', getCart);
router.post('/add', addToCart);
router.put('/update', updateQuantity);
router.delete('/item/:itemId', removeFromCart);
router.delete('/clear', clearCart);
router.post('/promo', applyPromo);

export default router;
