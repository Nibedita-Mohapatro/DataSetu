const jwt = require('jsonwebtoken');
const { getJwtSecret } = require('../config/env');
const { createHttpError } = require('../utils/httpError');

function jwtAuth(req, _res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return next(createHttpError(401, 'Authorization token is required'));
  }

  try {
    req.user = jwt.verify(token, getJwtSecret());
    return next();
  } catch (_error) {
    return next(createHttpError(401, 'Invalid or expired token'));
  }
}

module.exports = jwtAuth;
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { createHttpError } = require('../utils/httpError');

function jwtAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return next(createHttpError(401, 'Authorization token is required'));
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    return next();
  } catch (_error) {
    return next(createHttpError(401, 'Invalid or expired token'));
  }
}

module.exports = jwtAuth;
