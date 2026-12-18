// Middleware that handles unknown URLs and unexpected errors with friendly JSON messages.

// Runs when no route matches the request
const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Runs when any controller calls next(error)
const errorHandler = (err, req, res, next) => {
  // Broken JSON sent by the client
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "The request data is not valid JSON." });
  }

  // Mongoose validation failed (e.g. quantity below the minimum)
  if (err.name === "ValidationError") {
    const errors = {};
    Object.values(err.errors).forEach((e) => (errors[e.path] = e.message));
    return res.status(400).json({ success: false, message: "Please correct the highlighted fields.", errors });
  }

  // Wrong ID format
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid item ID." });
  }

  // MongoDB is down or unreachable
  if (err.name === "MongoNetworkError" || err.name === "MongooseServerSelectionError") {
    return res.status(503).json({ success: false, message: "Cannot reach the database right now. Please try again shortly." });
  }

  // Anything else: log the technical details on the server, send a simple message to the user
  console.error("Server error:", err);
  res.status(500).json({ success: false, message: "Something went wrong on the server. Please try again." });
};

module.exports = { notFound, errorHandler };
