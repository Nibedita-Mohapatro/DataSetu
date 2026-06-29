const crypto = require('crypto');

function generateTransactionId() {
  const date = new Date();
  const year = date.getFullYear();
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();

  return `TXN-${year}-${random}`;
}

function generateConsentId() {
  const date = new Date();
  const year = date.getFullYear();
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();

  return `CONSENT-${year}-${random}`;
}

module.exports = {
  generateTransactionId,
  generateConsentId,
};