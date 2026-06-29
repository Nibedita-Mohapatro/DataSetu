const { createHttpError } = require('../utils/httpError');

function requireRole(...allowedRoles) {
  return function roleMiddleware(req, _res, next) {
    if (!req.user) {
      return next(createHttpError(401, 'Authentication is required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(createHttpError(403, 'You do not have permission to access this resource'));
    }

    return next();
  };
}

module.exports = requireRole;