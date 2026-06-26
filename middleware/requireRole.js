const { createHttpError } = require('../utils/httpError');

function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(createHttpError(401, 'Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(createHttpError(403, 'Insufficient role permissions'));
    }

    return next();
  };
}

module.exports = requireRole;
const { createHttpError } = require('../utils/httpError');

function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(createHttpError(401, 'Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(createHttpError(403, 'Insufficient role permissions'));
    }

    return next();
  };
}

module.exports = requireRole;
