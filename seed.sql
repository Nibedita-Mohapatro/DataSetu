INSERT INTO users (id, name, email, password_hash, role, created_at)
VALUES
  (1, 'Aarav Sharma', 'user@datasetu.in', '$2a$10$RmLwOs/SYALDqQht7xy9ReqBKY9mxwpbzDRT7KkLDsNzHn6DlW4lm', 'USER', NOW()),
  (2, 'Priya Nair', 'department@datasetu.in', '$2a$10$RmLwOs/SYALDqQht7xy9ReqBKY9mxwpbzDRT7KkLDsNzHn6DlW4lm', 'DEPARTMENT', NOW()),
  (3, 'Admin Officer', 'admin@datasetu.in', '$2a$10$RmLwOs/SYALDqQht7xy9ReqBKY9mxwpbzDRT7KkLDsNzHn6DlW4lm', 'ADMIN', NOW())
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('users', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM users), 1));

INSERT INTO service_registry (service_name, provider_name, endpoint_url, method, status, description)
VALUES
  ('identity-verification', 'Identity Department', 'http://localhost:4003/identity/verify', 'GET', 'ACTIVE', 'Returns identity verification status only'),
  ('education-verification', 'Education Department', 'http://localhost:4004/education/verify', 'GET', 'ACTIVE', 'Returns education verification status only'),
  ('revenue-verification', 'Revenue Department', 'http://localhost:4005/revenue/verify', 'GET', 'ACTIVE', 'Returns revenue verification status only')
ON CONFLICT (service_name) DO NOTHING;

INSERT INTO identity_records (user_id, full_name, dob, address, verification_status)
VALUES
  (1, 'Aarav Sharma', '1998-08-15', 'Mumbai, Maharashtra', 'VERIFIED'),
  (2, 'Priya Nair', '1996-03-21', 'Bengaluru, Karnataka', 'VERIFIED')
ON CONFLICT DO NOTHING;

INSERT INTO education_records (user_id, qualification, institution, passing_year, verification_status)
VALUES
  (1, 'B.Tech Computer Science', 'National Institute of Technology', 2020, 'VERIFIED'),
  (2, 'MBA', 'Indian Institute of Management', 2018, 'VERIFIED')
ON CONFLICT DO NOTHING;

INSERT INTO revenue_records (user_id, income_category, certificate_status, verification_status)
VALUES
  (1, 'Salaried', 'ISSUED', 'VERIFIED'),
  (2, 'Self-Employed', 'ISSUED', 'VERIFIED')
ON CONFLICT DO NOTHING;
INSERT INTO users (id, name, email, password_hash, role)
VALUES
  (1, 'Aarav Sharma', 'user@datasetu.in', '$2a$10$8uYlA1w2ZxI8p3hK9Qm6Uu7g0k0D8B6xR3U6lD0V9uBfYw5G6Y9rW', 'USER'),
  (2, 'Priya Nair', 'department@datasetu.in', '$2a$10$8uYlA1w2ZxI8p3hK9Qm6Uu7g0k0D8B6xR3U6lD0V9uBfYw5G6Y9rW', 'DEPARTMENT'),
  (3, 'Admin Officer', 'admin@datasetu.in', '$2a$10$8uYlA1w2ZxI8p3hK9Qm6Uu7g0k0D8B6xR3U6lD0V9uBfYw5G6Y9rW', 'ADMIN')
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('users', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM users), 1));

INSERT INTO service_registry (service_name, provider_name, endpoint_url, method, status, description)
VALUES
  ('identity-verification', 'Identity Department', 'http://localhost:4003/identity/verify', 'GET', 'ACTIVE', 'Returns identity verification status only'),
  ('education-verification', 'Education Department', 'http://localhost:4004/education/verify', 'GET', 'ACTIVE', 'Returns education verification status only'),
  ('revenue-verification', 'Revenue Department', 'http://localhost:4005/revenue/verify', 'GET', 'ACTIVE', 'Returns revenue verification status only')
ON CONFLICT (service_name) DO NOTHING;

INSERT INTO identity_records (user_id, full_name, dob, address, verification_status)
VALUES
  (1, 'Aarav Sharma', '1998-08-15', 'Mumbai, Maharashtra', 'VERIFIED'),
  (2, 'Priya Nair', '1996-03-21', 'Bengaluru, Karnataka', 'VERIFIED')
ON CONFLICT DO NOTHING;

INSERT INTO education_records (user_id, qualification, institution, passing_year, verification_status)
VALUES
  (1, 'B.Tech Computer Science', 'National Institute of Technology', 2020, 'VERIFIED'),
  (2, 'MBA', 'Indian Institute of Management', 2018, 'VERIFIED')
ON CONFLICT DO NOTHING;

INSERT INTO revenue_records (user_id, income_category, certificate_status, verification_status)
VALUES
  (1, 'Salaried', 'ISSUED', 'VERIFIED'),
  (2, 'Self-Employed', 'ISSUED', 'VERIFIED')
ON CONFLICT DO NOTHING;
