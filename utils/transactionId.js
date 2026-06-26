const crypto = require('crypto');

function generateTransactionId() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `TXN-${year}-${suffix}`;
}

function generateConsentId() {
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `CONSENT-${suffix}`;
}

module.exports = {
  generateConsentId,
  generateTransactionId,
};
const crypto = require('crypto');

function generateTransactionId() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `TXN-${year}-${suffix}`;
}

function generateConsentId() {
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `CONSENT-${suffix}`;
}

module.exports = {
  generateConsentId,
  generateTransactionId
};
