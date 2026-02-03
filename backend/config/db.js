const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/barangayBolasiDB';
  try {
    // Mongoose v7+ no longer requires or supports `useNewUrlParser`/`useUnifiedTopology` options.
    await mongoose.connect(uri);
    console.log('MongoDB connected to', uri);

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message || err);
    process.exit(1);
  }
};

module.exports = connectDB;
