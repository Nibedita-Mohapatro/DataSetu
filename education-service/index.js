const { z } = require('zod');
const env = require('../config/env');
const { createServiceApp } = require('../shared/appFactory');
const { createHttpError } = require('../utils/httpError');
const jwtAuth = require('../middleware/jwtAuth');
const { query } = require('../database/connection');

const verifySchema = z.object({
  userId: z.coerce.number().int().positive()
});

const app = createServiceApp('education-service');

app.get('/education/verify', jwtAuth, async (req, res, next) => {
  try {
    const parsed = verifySchema.safeParse(req.query);

    if (!parsed.success) {
      throw createHttpError(400, 'Invalid verification query', parsed.error.flatten());
    }

    const { userId } = parsed.data;
    const result = await query(
      'SELECT verification_status FROM education_records WHERE user_id = $1 ORDER BY id DESC LIMIT 1',
      [userId]
    );

    const record = result.rows[0];

    res.json({
      service: 'education-verification',
      userId,
      verificationStatus: record ? record.verification_status : 'NOT_FOUND'
    });
  } catch (error) {
    next(error);
  }
});

const port = env.ports.education;

app.listen(port, () => {
  console.log(`education-service running on port ${port}`);
});
