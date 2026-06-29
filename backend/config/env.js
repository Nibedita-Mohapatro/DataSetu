require('dotenv').config();

function getPort(name, fallback) {
  const parsed = Number.parseInt(process.env[name], 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getCorsOrigins() {
  const originValue = process.env.CORS_ORIGIN || 'http://localhost:5173';
  return originValue
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-only-secret';
}

function getDatabaseUrl() {
  return process.env.DATABASE_URL;
}

module.exports = {
  corsOrigin: getCorsOrigins(),
  databaseUrl: getDatabaseUrl(),
  jwtSecret: getJwtSecret(),
  ports: {
    auth: getPort('PORT_AUTH_SERVICE', 4001),
    exchange: getPort('PORT_EXCHANGE_SERVICE', 4002),
    identity: getPort('PORT_IDENTITY_SERVICE', 4003),
    education: getPort('PORT_EDUCATION_SERVICE', 4004),
    revenue: getPort('PORT_REVENUE_SERVICE', 4005)
  },
  getCorsOrigins,
  getDatabaseUrl,
  getJwtSecret,
  getServicePort: getPort,
};
