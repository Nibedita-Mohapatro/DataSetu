const jwt = require('jsonwebtoken');
const { z } = require('zod');
const env = require('../config/env');
const { createServiceApp } = require('../shared/appFactory');
const { createHttpError } = require('../utils/httpError');
const jwtAuth = require('../middleware/jwtAuth');
const { query } = require('../database/connection');
const bcrypt = require('bcryptjs');

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const app = createServiceApp('auth-service');

app.post('/auth/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      throw createHttpError(400, 'Invalid login payload', parsed.error.flatten());
    }

    const { email, password } = parsed.data;
    const result = await query(
      'SELECT id, name, email, password_hash, role FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1',
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      throw createHttpError(401, 'Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      throw createHttpError(401, 'Invalid email or password');
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      env.jwtSecret,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
});

app.get('/auth/me', jwtAuth, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = $1 LIMIT 1',
      [req.user.id]
    );

    const user = result.rows[0];

    if (!user) {
      throw createHttpError(404, 'User not found');
    }

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    next(error);
  }
});

const port = env.ports.auth;

app.listen(port, () => {
  console.log(`auth-service running on port ${port}`);
});
