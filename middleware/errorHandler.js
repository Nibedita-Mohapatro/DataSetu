function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const payload = {
    error: error.message || 'Internal Server Error',
  };

  if (error.details) {
    payload.details = error.details;
  }

  res.status(statusCode).json(payload);
}

module.exports = errorHandler;
function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    error: error.message || 'Internal Server Error',
    ...(error.details ? { details: error.details } : {})
  });
}

module.exports = errorHandler;
