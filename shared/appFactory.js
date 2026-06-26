const express = require('express');
const cors = require('cors');
const { getCorsOrigins } = require('../config/env');
const requestLogger = require('../middleware/requestLogger');
const errorHandler = require('../middleware/errorHandler');
const { createHttpError } = require('../utils/httpError');

function createServiceApp(serviceName) {
  const app = express();

  app.use(cors({ origin: getCorsOrigins(), credentials: true }));
  app.use(express.json());
  app.use(requestLogger);

  app.get('/health', (_req, res) => {
    res.json({ service: serviceName, status: 'running' });
  });

  app.use((_req, _res, next) => next(createHttpError(404, 'Route not found')));
  app.use(errorHandler);

  return app;
}

module.exports = {
  createServiceApp,
};
const express = require('express');
const cors = require('cors');
const env = require('../config/env');
const requestLogger = require('../middleware/requestLogger');
const errorHandler = require('../middleware/errorHandler');
const notFound = require('../middleware/notFound');

function createServiceApp(serviceName) {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());
  app.use(requestLogger);

  app.get('/health', (_req, res) => {
    res.json({ service: serviceName, status: 'running' });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = {
  createServiceApp
};
