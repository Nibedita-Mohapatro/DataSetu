# Setup Guide

## 1. Install prerequisites

- Node.js 18+
- PostgreSQL 14+
- psql client

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Copy `.env.example` to `.env` and update values.

Required values:

- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`
- `PORT_AUTH_SERVICE`
- `PORT_EXCHANGE_SERVICE`
- `PORT_IDENTITY_SERVICE`
- `PORT_EDUCATION_SERVICE`
- `PORT_REVENUE_SERVICE`

## 4. Initialize the database

Run SQL files in order:

```bash
psql -d data_setu_poc -f database/schema.sql
psql -d data_setu_poc -f database/seed.sql
```

## 5. Start services

Run each service in a separate terminal:

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## 6. Validate with Postman

Suggested call order:

1. `POST /auth/login`
2. `POST /consent/create`
3. `POST /exchange/request-verification`
4. `GET /audit/logs` (admin)
5. `GET /health` for each service
