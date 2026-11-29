import express from 'express';
import { createOrder, getOrderHistory, getOrderById } from '../controllers/orderController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(optionalAuth);

router.post('/', createOrder);
router.get('/', getOrderHistory);
router.get('/:serial', getOrderById);

export default router;
