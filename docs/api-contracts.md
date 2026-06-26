# API Contracts

## Auth Service

### `POST /auth/login`

Purpose: authenticate a user and return a JWT.

Request body:

```json
{
  "email": "user@datasetu.in",
  "password": "Password@123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "name": "Aarav Sharma",
    "role": "USER"
  }
}
```

### `GET /auth/me`

Purpose: return the current authenticated user.

Headers: `Authorization: Bearer <token>`

Response:

```json
{
  "user": {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "user@datasetu.in",
    "role": "USER"
  }
}
```

## Exchange Service

### `POST /consent/create`

Purpose: create consent records for one or more services.

Request body:

```json
{
  "userId": 1,
  "services": ["identity-verification", "education-verification"],
  "purpose": "Service eligibility verification"
}
```

Response:

```json
{
  "consentId": "CONSENT-ABCD1234",
  "status": "APPROVED",
  "expiresAt": "2026-07-26T00:00:00.000Z",
  "services": ["identity-verification", "education-verification"]
}
```

### `GET /consent`

Purpose: list consent records. Admins can view all records; users see their own records.

Headers: `Authorization: Bearer <token>`

### `POST /exchange/request-verification`

Purpose: validate consent, look up registry entries, call provider APIs, and return combined verification results.

Request body:

```json
{
  "userId": 1,
  "services": ["identity-verification", "education-verification", "revenue-verification"],
  "purpose": "Service eligibility verification",
  "consentId": "CONSENT-ABCD1234"
}
```

Response:

```json
{
  "transactionId": "TXN-2026-ABCD1234",
  "status": "completed",
  "results": [
    {
      "service": "identity-verification",
      "provider": "Identity Department",
      "status": "verified"
    }
  ]
}
```

### `GET /audit/logs`

Purpose: return audit log records. Admin only.

Headers: `Authorization: Bearer <token>`

## Provider Services

### `GET /identity/verify?userId=1`

Purpose: return identity verification status only.

### `GET /education/verify?userId=1`

Purpose: return education verification status only.

### `GET /revenue/verify?userId=1`

Purpose: return revenue verification status only.

## Health Checks

### `GET /health`

Purpose: return a basic running status for each service.

Response:

```json
{
  "service": "service-name",
  "status": "running"
}
```
# API Contracts

## Auth Service

### `POST /auth/login`

Request body:

```json
{
  "email": "user@datasetu.in",
  "password": "Password@123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "name": "Aarav Sharma",
    "role": "USER"
  }
}
```

Purpose: authenticate a user and return a JWT.

### `GET /auth/me`

Headers: `Authorization: Bearer <token>`

Response:

```json
{
  "user": {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "user@datasetu.in",
    "role": "USER"
  }
}
```

Purpose: return the authenticated user profile.

## Exchange Service

### `POST /consent/create`

Request body:

```json
{
  "userId": 1,
  "services": ["identity-verification", "education-verification"],
  "purpose": "Service eligibility verification"
}
```

Response:

```json
{
  "consentId": "CONSENT-xxxx",
  "status": "APPROVED",
  "expiresAt": "2026-07-26T00:00:00.000Z",
  "services": ["identity-verification", "education-verification"]
}
```

Purpose: create a PoC consent record.

### `GET /consent`

Headers: `Authorization: Bearer <token>`

Response:

```json
{
  "records": []
}
```

Purpose: list consent records for the current user, or all records for admin.

### `POST /exchange/request-verification`

Request body:

```json
{
  "userId": 1,
  "services": ["identity-verification", "education-verification", "revenue-verification"],
  "purpose": "Service eligibility verification",
  "consentId": "CONSENT-xxxx"
}
```

Response:

```json
{
  "transactionId": "TXN-2026-0001",
  "status": "completed",
  "results": [
    {
      "service": "identity-verification",
      "provider": "Identity Department",
      "status": "verified"
    }
  ]
}
```

Purpose: validate consent, route to provider APIs, store audit logs, and return combined verification results.

### `GET /audit/logs`

Headers: `Authorization: Bearer <token>`

Role: `ADMIN` only

Response:

```json
{
  "logs": []
}
```

Purpose: retrieve audit logs.

## Provider Services

### `GET /identity/verify?userId=1`
### `GET /education/verify?userId=1`
### `GET /revenue/verify?userId=1`

Headers: `Authorization: Bearer <token>`

Response example:

```json
{
  "service": "identity-verification",
  "userId": 1,
  "verificationStatus": "VERIFIED"
}
```

Purpose: return only the verification status from the department-owned table.

## Health checks

### `GET /health`

Response:

```json
{
  "service": "service-name",
  "status": "running"
}
```
