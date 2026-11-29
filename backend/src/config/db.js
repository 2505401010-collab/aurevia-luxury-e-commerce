import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.trim() === '') {
    console.log('\x1b[33m%s\x1b[0m', '───────────────────────────────────────────────────────────────────');
    console.log('\x1b[33m%s\x1b[0m', ' [AUREVIA DATABASE CONFIGURATION NOTICE]');
    console.log('\x1b[33m%s\x1b[0m', ' MONGODB_URI is not set in backend/.env.');
    console.log('\x1b[33m%s\x1b[0m', ' The server is running with In-Memory Demo Storage.');
    console.log('\x1b[33m%s\x1b[0m', ' To connect MongoDB Atlas:');
    console.log('\x1b[33m%s\x1b[0m', ' 1. Copy your MongoDB Atlas connection string.');
    console.log('\x1b[33m%s\x1b[0m', ' 2. Set MONGODB_URI in backend/.env.');
    console.log('\x1b[33m%s\x1b[0m', ' 3. Run: npm --prefix backend run seed');
    console.log('\x1b[33m%s\x1b[0m', '───────────────────────────────────────────────────────────────────');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('\x1b[32m%s\x1b[0m', `✓ [AUREVIA DATABASE] MongoDB Atlas Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    const cleanErr = error.message.replace(/\/\/.*@/, '//<redacted>@');
    console.error('\x1b[31m%s\x1b[0m', `✗ [AUREVIA DATABASE ERROR] Connection failed: ${cleanErr}`);
    console.log('\x1b[33m%s\x1b[0m', '  Falling back to In-Memory Demo Storage for uninterrupted service.');
    return false;
  }
};

export const isDbConnected = () => isConnected;
