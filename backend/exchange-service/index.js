const { z } = require('zod');
const env = require('../config/env');
const { createServiceApp } = require('../shared/appFactory');
const { createHttpError } = require('../utils/httpError');
const jwtAuth = require('../middleware/jwtAuth');
const requireRole = require('../middleware/requireRole');
const { query, withTransaction } = require('../database/connection');
const { generateConsentId, generateTransactionId } = require('../utils/transactionId');
const { callRegisteredService } = require('../shared/serviceClient');
const { CONSENT_STATUS, REQUEST_STATUS, ROLES, SERVICE_STATUS } = require('../shared/constants');

const consentCreateSchema = z.object({
  userId: z.coerce.number().int().positive(),
  services: z.array(z.string().min(1)).min(1),
  purpose: z.string().min(1)
});

const verificationRequestSchema = z.object({
  userId: z.coerce.number().int().positive(),
  services: z.array(z.string().min(1)).min(1),
  purpose: z.string().min(1),
  consentId: z.string().min(1)
});

const app = createServiceApp('exchange-service');

async function getActiveService(serviceName) {
  const result = await query(
    'SELECT service_name, provider_name, endpoint_url, method, status, description FROM service_registry WHERE service_name = $1 AND status = $2 LIMIT 1',
    [serviceName, SERVICE_STATUS.ACTIVE]
  );

  return result.rows[0] || null;
}

app.post('/consent/create', jwtAuth, requireRole(ROLES.USER, ROLES.ADMIN), async (req, res, next) => {
  try {
    const parsed = consentCreateSchema.safeParse(req.body);

    if (!parsed.success) {
      throw createHttpError(400, 'Invalid consent payload', parsed.error.flatten());
    }

    const { userId, services, purpose } = parsed.data;
    const consentId = generateConsentId();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const records = await withTransaction(async (client) => {
      const created = [];

      for (const serviceName of services) {
        const registry = await client.query(
          'SELECT provider_name FROM service_registry WHERE service_name = $1 AND status = $2 LIMIT 1',
          [serviceName, SERVICE_STATUS.ACTIVE]
        );

        if (!registry.rows[0]) {
          throw createHttpError(404, `Registry entry not found for ${serviceName}`);
        }

        const insertResult = await client.query(
          `INSERT INTO consent_records
           (consent_id, user_id, requested_service, provider_name, purpose, status, expires_at, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
           RETURNING id, consent_id, requested_service, provider_name, purpose, status, expires_at, created_at`,
          [consentId, userId, serviceName, registry.rows[0].provider_name, purpose, CONSENT_STATUS.APPROVED, expiresAt]
        );

        created.push(insertResult.rows[0]);
      }

      return created;
    });

    res.status(201).json({
      consentId,
      status: CONSENT_STATUS.APPROVED,
      expiresAt,
      records
    });
  } catch (error) {
    next(error);
  }
});

app.get('/consent', jwtAuth, async (req, res, next) => {
  try {
    const isAdmin = req.user.role === ROLES.ADMIN;
    const userId = isAdmin && req.query.userId ? Number(req.query.userId) : req.user.id;

    const result = await query(
      isAdmin
        ? 'SELECT id, consent_id, user_id, requested_service, provider_name, purpose, status, expires_at, created_at FROM consent_records ORDER BY created_at DESC'
        : 'SELECT id, consent_id, user_id, requested_service, provider_name, purpose, status, expires_at, created_at FROM consent_records WHERE user_id = $1 ORDER BY created_at DESC',
      isAdmin ? [] : [userId]
    );

    res.json({ records: result.rows });
  } catch (error) {
    next(error);
  }
});

app.post('/exchange/request-verification', jwtAuth, requireRole(ROLES.USER, ROLES.ADMIN), async (req, res, next) => {
  try {
    const parsed = verificationRequestSchema.safeParse(req.body);

    if (!parsed.success) {
      throw createHttpError(400, 'Invalid verification payload', parsed.error.flatten());
    }

    const { userId, services, purpose, consentId } = parsed.data;
    const consentResult = await query(
      `SELECT consent_id, requested_service, provider_name, purpose, status, expires_at
       FROM consent_records
       WHERE user_id = $1 AND consent_id = $2`,
      [userId, consentId]
    );

    if (consentResult.rows.length === 0) {
      throw createHttpError(403, 'Consent not found');
    }

    const consentIsValid = consentResult.rows.every((row) => row.status === CONSENT_STATUS.APPROVED);
    const consentMatchesPurpose = consentResult.rows.every((row) => row.purpose === purpose);
    const consentIsExpired = consentResult.rows.some((row) => new Date(row.expires_at).getTime() < Date.now());
    const consentServices = consentResult.rows.map((row) => row.requested_service);

    if (!consentIsValid || !consentMatchesPurpose || consentIsExpired) {
      throw createHttpError(403, 'Consent is not valid for this request');
    }

    if (!services.every((serviceName) => consentServices.includes(serviceName))) {
      throw createHttpError(403, 'Consent does not cover all requested services');
    }

    const transactionId = generateTransactionId();
    const results = [];

    await withTransaction(async (client) => {
      for (const serviceName of services) {
        const registry = await getActiveService(serviceName);

        if (!registry) {
          await client.query(
            `INSERT INTO audit_logs
             (transaction_id, user_id, requester_role, service_called, provider_name, request_status, timestamp, remarks)
             VALUES ($1, $2, $3, $4, $5, $6, NOW(), $7)`,
            [transactionId, userId, req.user.role, serviceName, 'Unknown', REQUEST_STATUS.FAILED, 'Service not found in registry']
          );

          results.push({
            service: serviceName,
            provider: 'Unknown',
            status: 'failed'
          });

          continue;
        }

        try {
          const providerResponse = await callRegisteredService(registry, userId, req.headers.authorization);
          const verificationStatus = providerResponse.verificationStatus || providerResponse.status || 'unknown';

          await client.query(
            `INSERT INTO audit_logs
             (transaction_id, user_id, requester_role, service_called, provider_name, request_status, timestamp, remarks)
             VALUES ($1, $2, $3, $4, $5, $6, NOW(), $7)`,
            [transactionId, userId, req.user.role, registry.service_name, registry.provider_name, REQUEST_STATUS.SUCCESS, `Verification status: ${verificationStatus}`]
          );

          results.push({
            service: registry.service_name,
            provider: registry.provider_name,
            status: verificationStatus
          });
        } catch (serviceError) {
          await client.query(
            `INSERT INTO audit_logs
             (transaction_id, user_id, requester_role, service_called, provider_name, request_status, timestamp, remarks)
             VALUES ($1, $2, $3, $4, $5, $6, NOW(), $7)`,
            [transactionId, userId, req.user.role, registry.service_name, registry.provider_name, REQUEST_STATUS.FAILED, serviceError.message]
          );

          results.push({
            service: registry.service_name,
            provider: registry.provider_name,
            status: 'failed',
            remarks: serviceError.message
          });
        }
      }
    });

    const status = results.some((result) => result.status === 'failed') ? 'partial_failure' : 'completed';

    res.json({
      transactionId,
      status,
      results
    });
  } catch (error) {
    next(error);
  }
});

app.get('/audit/logs', jwtAuth, requireRole(ROLES.ADMIN), async (_req, res, next) => {
  try {
    const result = await query(
      'SELECT id, transaction_id, user_id, requester_role, service_called, provider_name, request_status, timestamp, remarks FROM audit_logs ORDER BY timestamp DESC'
    );

    res.json({ logs: result.rows });
  } catch (error) {
    next(error);
  }
});

app.get('/audit/logs/', jwtAuth, requireRole(ROLES.ADMIN), async (_req, res, next) => {
  try {
    const result = await query(
      'SELECT id, transaction_id, user_id, requester_role, service_called, provider_name, request_status, timestamp, remarks FROM audit_logs ORDER BY timestamp DESC'
    );

    res.json({ logs: result.rows });
  } catch (error) {
    next(error);
  }
});

const port = env.ports.exchange;

app.listen(port, () => {
  console.log(`exchange-service running on port ${port}`);
});
