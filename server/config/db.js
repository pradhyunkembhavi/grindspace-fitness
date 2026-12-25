import mongoose from 'mongoose';

const DB_NAME = 'grindspace_fitness';

/**
 * Returns true only when Mongoose has an active connection.
 */
export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

/**
 * Establishes a MongoDB Atlas connection using MONGODB_URI.
 * Refuses to report connected when credentials are missing.
 */
export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || !uri.trim()) {
    console.error('MONGODB_URI is not configured. Database is NOT connected.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      dbName: DB_NAME,
    });
    console.log(`MongoDB Atlas connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
    return false;
  }
};
