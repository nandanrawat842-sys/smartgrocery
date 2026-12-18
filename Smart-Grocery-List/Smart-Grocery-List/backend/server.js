// Entry point of the backend. Starts Express and connects to MongoDB.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("./config/db");
const groceryRoutes = require("./routes/groceryRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React app to call this API (CORS)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim());
app.use(cors({ origin: allowedOrigins }));

// Read JSON data sent in the request body
app.use(express.json());

// Simple check to see that the server is running
app.get("/", (req, res) => {
  res.json({ success: true, message: "Smart Grocery List API is running." });
});

// If MongoDB disconnects while the server is running, tell the user clearly
app.use("/api/groceries", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, message: "Database is not connected. Please try again shortly." });
  }
  next();
});

app.use("/api/groceries", groceryRoutes);

app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB first, then start listening for requests
connectDB().then(() => {
  const server = app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Change PORT in .env or close the other program.`);
    } else {
      console.error("Server failed to start:", error.message);
    }
    process.exit(1);
  });
});
