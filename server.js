import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import dns from 'dns';
import { seedJsonDbIfEmpty } from './models/dbAdapter.js';

// Force DNS servers to bypass Windows/ISP local resolution limits for MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Import Route Handlers
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import stockRoutes from './routes/stock.js';
import salesRoutes from './routes/sales.js';
import analyticsRoutes from './routes/analytics.js';
import aiRoutes from './routes/ai.js';

// Load environmental parameters - triggered restart for Atlas connection
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nostic-pos';
console.log('🔌 Connecting to MongoDB...');

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('✅ Connected securely to MongoDB database.');
  })
  .catch((err) => {
    console.warn('⚠️ Could not connect to MongoDB server. Falling back to ultra-resilient Local File Database mode!');
    console.warn(`Reason: ${err.message}`);
  })
  .finally(async () => {
    // Bootstrap and seed local files database if MongoDB is offline or collections are empty
    await seedJsonDbIfEmpty();
  });

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev')); // Dev level logger

// API Routing mounting points
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/ai', aiRoutes);

// Base route / Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date(),
    branch: 'Nostic Ice Cream - Ramapuram Branch, Chennai',
    dbState: mongoose.connection.readyState === 1 ? 'MongoDB Connected' : 'Local File Database'
  });
});

// 404 Fallback Route
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'API Route not found.' });
});

// Global Error boundary handling
app.use((err, req, res, next) => {
  console.error('Unhandled Server Exception:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'An unexpected operational failure occurred on the server.'
  });
});

// Start listener
app.listen(PORT, () => {
  console.log(`🚀 Nostic POS Backend running on http://localhost:${PORT}`);
  console.log(`📍 Ramapuram Branch, Chennai Franchise Active.`);
  console.log(`💡 Access default Admin: NST-WRK-1001 / nosticadminpassword`);
});
