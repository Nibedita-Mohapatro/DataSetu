# Data Setu

Data Setu is an India-ready, X-Road-inspired secure data exchange proof of concept. It demonstrates secure interoperability, decentralized data ownership, consent-driven sharing, service discovery, and audit logging using a lightweight Node.js microservices architecture.

## Project Structure

- `backend/` all backend services and shared backend modules
- `backend/auth-service/` authentication endpoints
- `backend/exchange-service/` consent, routing, and orchestration
- `backend/identity-service/` identity verification provider
- `backend/education-service/` education verification provider
- `backend/revenue-service/` revenue verification provider
- `backend/config/` environment configuration helpers
- `backend/middleware/` auth, role, logger, and error middleware
- `backend/shared/` shared app bootstrap, constants, and service client
- `backend/utils/` utility helpers
- `database/` database connection and SQL assets (`schema.sql`, `seed.sql`)
- `docs/` architecture, setup, and API docs
- `frontend/` frontend placeholder
- `node_modules/` root-level dependency installation

## Run Locally

1. Install dependencies.

```bash
npm install
```

2. Copy `.env.example` to `.env` and configure values.

3. Initialize database schema and seed data.

```bash
psql -d data_setu_poc -f database/schema.sql
psql -d data_setu_poc -f database/seed.sql
```

4. Start each service in a separate terminal.

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## Notes

- Services are intentionally independent and share only common helpers from `backend/shared`, `backend/middleware`, `backend/utils`, and `backend/config`.
- Database access is centralized through `database/connection.js`.
