function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;

  if (res.headersSent) {
    return next(err);
  }

  const payload = {
    error: err.message || 'Internal server error',
  };

  if (process.env.NODE_ENV !== 'production') {
    payload.stack = err.stack;
  }

  return res.status(statusCode).json(payload);
}

module.exports = errorHandler;
