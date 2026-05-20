// config/db.js
const mongoose = require("mongoose");

const CATEGORY_COLORS = {
  AI:         { accent: "#818cf8", gradientStop: "#1e1b4b" },
  Geopolitics:{ accent: "#f87171", gradientStop: "#2d1515" },
  Climate:    { accent: "#2dd4bf", gradientStop: "#042f2e" },
  Tech:       { accent: "#c084fc", gradientStop: "#1a1a2e" },
  Economy:    { accent: "#fbbf24", gradientStop: "#2d1f00" },
  Health:     { accent: "#4ade80", gradientStop: "#1a2e00" },
  Science:    { accent: "#38bdf8", gradientStop: "#0c1e2e" },
  General:    { accent: "#94a3b8", gradientStop: "#1e293b" },
};

async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/ainews";
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.warn("⚠️  Local/remote MongoDB unavailable, starting in-memory MongoDB...");
    try {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      const mongod = await MongoMemoryServer.create();
      const memUri = mongod.getUri();
      const conn = await mongoose.connect(memUri);
      console.log(`✅ In-memory MongoDB connected: ${conn.connection.host}`);
      console.log("⚠️  Data will be lost when the server stops (dev mode only).");
    } catch (memErr) {
      console.error("❌ MongoDB connection failed:", err.message);
      console.error("❌ In-memory MongoDB also failed:", memErr.message);
      console.warn("⚠️  Running without database – saves/cache/auth disabled");
    }
  }
}

module.exports = { connectDB, CATEGORY_COLORS };
