const mongoose = require('mongoose');
const config = require('../config/config');
const { removeImageExpiryIndexes } = require('./removeImageExpiryIndexes');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(config.mongoose.url);
    isConnected = true;
    console.log('MongoDB connected');
    // Never let this block the request: it only cleans up an old index.
    removeImageExpiryIndexes(mongoose.connection.db).catch(() => {});
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    throw err;
  }
};

const getDB = () => mongoose.connection.db;

module.exports = { connectDB, getDB, mongoose };
