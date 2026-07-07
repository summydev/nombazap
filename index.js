const authentication = require('./authentication');
const createCheckout = require('./creates/checkout');
const paymentSuccessTrigger = require('./triggers/payment_success');
// This function runs before EVERY API call Zapier makes
const includeBearerToken = (request, z, bundle) => {
  if (bundle.authData.sessionKey) {
    request.headers.Authorization = `Bearer ${bundle.authData.sessionKey}`;
  }
  if (bundle.authData.accountId) {
    request.headers.accountId = bundle.authData.accountId;
  }
  return request;
};

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,
  authentication: authentication,
  
  beforeRequest: [
    includeBearerToken
  ],

  afterResponse: [],
  resources: {},
  triggers: {
    [paymentSuccessTrigger.key]: paymentSuccessTrigger
  },
  searches: {},
  creates: {
    [createCheckout.key]: createCheckout
  }
};