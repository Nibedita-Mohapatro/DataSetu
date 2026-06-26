# Architecture

Data Setu is a lightweight India-ready secure data exchange PoC inspired by X-Road. The goal is to show the core trust and routing pattern without building a full national-scale security stack on day one.

## Core Principles

- Data is not centralized into one monolith database.
- Each department owns its own mock data store tables.
- The exchange service only orchestrates and routes requests.
- Service discovery comes from the PostgreSQL service registry.
- Consent is checked before any data access happens.
- Audit logs capture every verification transaction.

## High-level flow

1. User authenticates through the auth service.
2. The portal calls the exchange service with a consent ID and requested services.
3. The exchange service validates JWT and consent.
4. The exchange service looks up each service in the registry.
5. The exchange service calls the matching provider service.
6. Each provider service checks its own table and returns only verification status.
7. The exchange service stores audit log rows.
8. The exchange service returns a combined result.

## Simplifications for the PoC

- PostgreSQL is used as the service registry, consent store, and audit store.
- JWT is used for the first authentication pass.
- Consent approval is simulated to keep the demo fast.
- Provider services are local REST APIs rather than enterprise department stacks.

## Planned extension points

- Add a React consent approval screen.
- Add Kong as an optional gateway layer.
- Add Docker Compose for easier local bootstrapping.
- Add more provider departments.
- Add stronger identity assurance and key management later.
# Architecture

Data Setu is a lightweight, India-ready, X-Road-inspired proof of concept. It is intentionally not a full Estonia X-Road replica. The goal is to demonstrate the core trust and interoperability pattern in a way that is simple, cost-effective, and easy for interns to extend.

## Core ideas

- Data is not centralized in one application database.
- Each department keeps its own data in its own tables.
- The exchange service routes requests and does not own the department data.
- The service registry in PostgreSQL maps logical service names to provider endpoints.
- Consent is checked before a request reaches a provider API.
- Audit logs capture every transaction for traceability.

## Request flow

1. User logs in through the auth service.
2. User creates consent in the exchange service.
3. User requests verification for one or more services.
4. Exchange service validates JWT and input.
5. Exchange service checks consent records.
6. Exchange service looks up each service in the registry.
7. Exchange service calls the matching provider service.
8. Provider service checks its own database table and returns only verification status.
9. Exchange service stores audit logs and returns the combined response.

## Simplifications for the PoC

- JWT is used instead of a larger enterprise identity setup.
- PostgreSQL is used for registry, consent, and logs.
- Provider APIs are local Express services.
- Consent approval is simulated to keep the demo flow fast.
- Docker and Kong are optional extension points, not day-one blockers.

## Extension points

- Add a frontend consent approval screen.
- Swap direct service URLs for Kong routes if gateway control becomes necessary.
- Add more departments by extending the registry and creating new provider services.
- Add stronger audit retention or immutable storage later.
