import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, isDbConnected } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import engravingRoutes from './routes/engravingRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, postman)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // Permissive for local dev testing
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-guest-id']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logger for development
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== 'test') {
      console.log(`[AUREVIA API] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Root / Health Check
app.get('/', (req, res) => {
  res.json({
    brand: 'AUREVIA',
    tagline: 'Hydration Beyond Luxury',
    version: '1.0.0',
    status: 'Operational',
    database: isDbConnected() ? 'Connected (MongoDB Atlas)' : 'In-Memory Demo Storage',
    docs: {
      auth: '/api/auth',
      products: '/api/products',
      collections: '/api/products/collections',
      cart: '/api/cart',
      wishlist: '/api/wishlist',
      orders: '/api/orders',
      engraving: '/api/engraving',
      inquiries: '/api/inquiries'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: isDbConnected() ? 'connected' : 'in-memory-fallback',
    uptime: process.uptime()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/engraving', engravingRoutes);
app.use('/api/inquiries', inquiryRoutes);

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route '${req.originalUrl}' does not exist on Maison AUREVIA server.`
  });
});

// Global Error Handler
app.use(errorHandler);

// Connect Database & Start Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log('\x1b[36m%s\x1b[0m', '═══════════════════════════════════════════════════════════════════');
    console.log('\x1b[36m%s\x1b[0m', ` ★ AUREVIA Luxury E-Commerce Backend Server Active`);
    console.log('\x1b[36m%s\x1b[0m', ` ★ Endpoint: http://localhost:${PORT}`);
    console.log('\x1b[36m%s\x1b[0m', ` ★ Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('\x1b[36m%s\x1b[0m', ` ★ Database: ${isDbConnected() ? 'MongoDB Atlas' : 'In-Memory Fallback'}`);
    console.log('\x1b[36m%s\x1b[0m', '═══════════════════════════════════════════════════════════════════');
  });
};

startServer();

export default app;
