const axios = require('axios');

async function callRegisteredService(serviceRow, userId, token) {
  const response = await axios({
    method: (serviceRow.method || 'GET').toLowerCase(),
    url: serviceRow.endpoint_url,
    params: { userId },
    headers: token ? { Authorization: token } : {},
    timeout: 5000,
    validateStatus: () => true
  });

  if (response.status >= 400) {
    const errorMessage = response.data && response.data.error ? response.data.error : `Service call failed with HTTP ${response.status}`;
    const error = new Error(errorMessage);
    error.statusCode = response.status;
    throw error;
  }

  return response.data;
}

module.exports = {
  callRegisteredService
};
