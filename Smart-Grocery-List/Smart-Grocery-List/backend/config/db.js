// Connects the application to MongoDB using Mongoose.
const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is missing. Add it to the backend/.env file.");
    process.exit(1);
  }

  try {
    // Give up after 5 seconds if MongoDB cannot be reached
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error("Check that MongoDB is running and that MONGO_URI in .env is correct.");
    process.exit(1);
  }
};

module.exports = connectDB;
