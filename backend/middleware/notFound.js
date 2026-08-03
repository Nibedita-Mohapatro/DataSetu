const { createHttpError } = require('../utils/httpError');

function notFound(_req, _res, next) {
  next(createHttpError(404, 'Route not found'));
}

module.exports = notFound;
