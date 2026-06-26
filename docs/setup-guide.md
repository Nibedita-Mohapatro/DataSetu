# Setup Guide

## 1. Install prerequisites

- Node.js 18 or newer
- PostgreSQL 14 or newer
- psql or another PostgreSQL client

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Copy `.env.example` to `.env` and update these values:

- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`
- service ports if you need to change defaults

## 4. Create the database schema

Run the SQL files in order:

```bash
psql -d datasetu -f schema.sql
psql -d datasetu -f seed.sql
```

## 5. Start the services

Run each service in a separate terminal:

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## 6. Test with Postman

Recommended request order:

1. `POST /auth/login`
2. `POST /consent/create`
3. `POST /exchange/request-verification`
4. `GET /audit/logs` as admin
5. `GET /health` for each service

## 7. Notes for the demo flow

- Use the token returned by login for protected endpoints.
- Consent creation is simulated as approved in this PoC.
- Exchange service may return partial failure if one provider is down, but it should not crash the whole flow.
# Setup Guide

## Install dependencies

```bash
npm install
```

## Configure environment variables

Copy `.env.example` to `.env` and update the values for your local PostgreSQL instance.

Important variables:

- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`
- service ports for auth, exchange, identity, education, and revenue

## Create the database

1. Create a PostgreSQL database such as `data_setu_poc`.
2. Run the schema.
3. Run the seed file.

```bash
psql -d data_setu_poc -f schema.sql
psql -d data_setu_poc -f seed.sql
```

## Start services

Each service can be started independently.

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## Test using Postman

1. Call `POST /auth/login` to get a JWT.
2. Add `Authorization: Bearer <token>` to protected requests.
3. Call `POST /consent/create`.
4. Call `POST /exchange/request-verification`.
5. Call `GET /audit/logs` as an admin user.
6. Call `/health` on each service to confirm they are running.
