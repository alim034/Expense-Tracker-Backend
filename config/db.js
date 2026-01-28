const mongoose = require("mongoose");

// Variable to cache the connection
let cachedConnection = null;

const connectDB = async () => {
  // If a connection exists, return it immediately
  if (cachedConnection) {
    console.log("=> Using existing database connection");
    return cachedConnection;
  }

  try {
    console.log("=> Creating new database connection");
    const db = await mongoose.connect(process.env.MONGO_URI);
    
    // Cache the connection
    cachedConnection = db;
    return db;
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    // Do not use process.exit(1) in serverless; let the function error out
    throw err; 
  }
};

module.exports = connectDB;