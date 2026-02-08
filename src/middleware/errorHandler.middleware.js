const errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join('; ');
    return res.status(400).json({ message: message || 'Validation failed.' });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(400).json({
      message: `Duplicate value for ${field}. Please use another.`,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID format.' });
  }

  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error.';
  res.status(status).json({ message });
};

module.exports = errorHandler;
