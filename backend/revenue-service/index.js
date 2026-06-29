const { z } = require('zod');
const env = require('../config/env');
const { createServiceApp } = require('../shared/appFactory');
const { createHttpError } = require('../utils/httpError');
const jwtAuth = require('../middleware/jwtAuth');
const { query } = require('../database/connection');

const verifySchema = z.object({
  userId: z.coerce.number().int().positive()
});

const app = createServiceApp('revenue-service');

app.get('/revenue/verify', jwtAuth, async (req, res, next) => {
  try {
    const parsed = verifySchema.safeParse(req.query);

    if (!parsed.success) {
      throw createHttpError(400, 'Invalid verification query', parsed.error.flatten());
    }

    const { userId } = parsed.data;
    const result = await query(
      'SELECT verification_status FROM revenue_records WHERE user_id = $1 ORDER BY id DESC LIMIT 1',
      [userId]
    );

    const record = result.rows[0];

    res.json({
      service: 'revenue-verification',
      userId,
      verificationStatus: record ? record.verification_status : 'NOT_FOUND'
    });
  } catch (error) {
    next(error);
  }
});

const port = env.ports.revenue;

app.listen(port, () => {
  console.log(`revenue-service running on port ${port}`);
});
