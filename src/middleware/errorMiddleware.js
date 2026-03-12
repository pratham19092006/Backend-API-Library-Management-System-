const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.statusCode && Number.isInteger(err.statusCode)) {
    return res.status(err.statusCode).json({
      message: err.message || "Error",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation error",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      message: "Duplicate value error",
      field: Object.keys(err.keyPattern || {})[0] || "unknown",
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  console.error("Unhandled error:", err);

  return res.status(500).json({
    message: process.env.NODE_ENV === "production" ? "Server error" : err.message,
  });
};

module.exports = {
  errorHandler,
};
