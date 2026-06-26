<<<<<<< HEAD
# Data Setu

Data Setu is an India-ready, X-Road-inspired secure data exchange proof of concept. It shows secure interoperability, decentralized data ownership, service discovery, consent-based sharing, and audit logging without introducing heavy enterprise infrastructure on day one.

## What is this

This PoC is a lightweight secure exchange platform for Indian public-sector or inter-department data sharing workflows. It is inspired by X-Road at the architectural level, but it is intentionally not an exact Estonia X-Road replica.

## What is simplified

- JWT is used for authentication for now.
- PostgreSQL stores the registry, consent records, audit logs, and mock department data.
- Provider services are simple Express services.
- Consent is auto-approved in the backend for the PoC flow.
- Kong is left as a future extension point, not a hard dependency.
- No Kafka, Kubernetes, OCSP, TSA, or full PKI stack is used.

## Folder map

- `frontend/` React portal placeholder.
- `backend/` reserved for future shared backend packaging.
- `auth-service/` login and user lookup.
- `exchange-service/` consent, registry lookup, orchestration, and audit logging.
- `identity-service/`, `education-service/`, `revenue-service/` provider APIs.
- `shared/` shared service bootstrap and constants.
- `config/` environment helpers.
- `database/` PostgreSQL connection helper.
- `middleware/` auth, role, logger, and error middleware.
- `utils/` transaction and HTTP helpers.
- `schema.sql` PostgreSQL schema.
- `seed.sql` sample users, registry rows, and mock records.
- `docs/` architecture, setup, contracts, and Postman collection.

## Run locally

1. Install dependencies.

```bash
npm install
```

2. Copy `.env.example` to `.env` and update your database credentials.

3. Run the schema and seed SQL in PostgreSQL.

```bash
psql -d datasetu -f schema.sql
psql -d datasetu -f seed.sql
```

4. Start each service in its own terminal.

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## Demo flow

1. User logs in.
2. User creates consent.
3. User requests verification.
4. Exchange service checks the registry.
5. Exchange service calls provider APIs.
6. Provider APIs check their own tables.
7. Audit logs are stored.
8. The combined response is returned.

## Future extension points

- React consent approval UI.
- Kong gateway configuration.
- Docker Compose for repeatable local deployment.
- More provider services and richer verification logic.
- Stronger identity and key management when the PoC evolves.
# Data Setu

Data Setu is an India-ready, lightweight, X-Road-inspired secure data exchange proof of concept. It demonstrates secure interoperability, decentralized data ownership, consent-based sharing, service discovery, and audit logging without copying the full Estonia X-Road stack.

## What this PoC is

- A modular backend foundation for secure cross-department data exchange.
- A registry-driven exchange layer that routes requests to provider services.
- A PostgreSQL-backed consent and audit trail.
- A clean base for an intern-friendly React frontend later.

## What is simplified

- JWT is used for authentication for now.
- PostgreSQL is used for service registry, consent, and audit data.
- Department APIs are simple Express services.
- Consent approval is simulated for the PoC.
- No Kafka, Kubernetes, OCSP, TSA, or real X-Road security servers.

## Folder Map

- `frontend/` React portal placeholder.
- `auth-service/` Login and profile endpoints.
- `exchange-service/` Consent, routing, audit logging, and orchestration.
- `identity-service/`, `education-service/`, `revenue-service/` Provider APIs.
- `shared/` Reusable app helpers and constants.
- `config/` Environment helpers.
- `database/` PostgreSQL connection helper.
- `middleware/` JWT, role, request logging, and error handling.
- `utils/` Transaction ID and other small helpers.
- `db/` Database notes and future DB assets.
- `docs/` Architecture, API contracts, setup guide, and Postman collection.
- `schema.sql` PostgreSQL schema.
- `seed.sql` Sample users, registry rows, and department records.

## Run locally

1. Install dependencies.

```bash
npm install
```

2. Copy `.env.example` to `.env` and set local values.

3. Run the database scripts.

```bash
psql -d data_setu_poc -f schema.sql
psql -d data_setu_poc -f seed.sql
```

4. Start each service in its own terminal.

```bash
npm run auth
npm run exchange
npm run identity
npm run education
npm run revenue
```

## Demo flow

1. User logs in.
2. User creates consent.
3. User requests verification.
4. Exchange service checks the registry.
5. Exchange service calls provider APIs.
6. Provider APIs verify from their own tables.
7. Audit logs are stored.
8. A combined response is returned.

## Future extension points

- Add a consent approval UI in React.
- Add Docker Compose later without changing the service boundaries.
- Add Kong as an optional API gateway.
- Introduce stronger identity and key management when the PoC grows.
- Add more departments and service types by extending the registry table.
=======
# DataSetu
India's X-Road Implementation
>>>>>>> 543df536fd9d2edc20caccea862710f79fd8e34e
