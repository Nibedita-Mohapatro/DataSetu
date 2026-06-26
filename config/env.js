require('dotenv').config();

function getServicePort(envName, fallbackPort) {
  const value = Number.parseInt(process.env[envName], 10);
  return Number.isFinite(value) ? value : fallbackPort;
}

function getCorsOrigins() {
  const originValue = process.env.CORS_ORIGIN || 'http://localhost:3000';
  return originValue.split(',').map((item) => item.trim()).filter(Boolean);
}

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-only-secret';
}

function getDatabaseUrl() {
  return process.env.DATABASE_URL;
}

module.exports = {
  getCorsOrigins,
  getDatabaseUrl,
  getJwtSecret,
  getServicePort,
};
require('dotenv').config();

function getPort(name, fallback) {
  const parsed = Number.parseInt(process.env[name], 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

module.exports = {
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET || 'dev-only-secret',
  ports: {
    auth: getPort('PORT_AUTH_SERVICE', 4001),
    exchange: getPort('PORT_EXCHANGE_SERVICE', 4002),
    identity: getPort('PORT_IDENTITY_SERVICE', 4003),
    education: getPort('PORT_EDUCATION_SERVICE', 4004),
    revenue: getPort('PORT_REVENUE_SERVICE', 4005)
  }
};
