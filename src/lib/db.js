// lib/db.js
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ Please define the MONGODB_URI in .env.local");
}

let isConnected = false; // connection flag

export const connectDb = async () => {
  if (isConnected) {
    console.log("🟢 Already connected to MongoDB");
    return;
  }

  if (mongoose.connection.readyState >= 1) {
    console.log("🟢 Using existing MongoDB connection");
    isConnected = true;
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw new Error("MongoDB connection failed");
  }
};
