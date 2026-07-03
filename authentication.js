module.exports = {
  type: 'session',
  fields: [
    { key: 'accountId', label: 'Parent Account ID', required: true, type: 'string', helpText: 'Find this in your Nomba Hackathon email.' },
    { key: 'subAccountId', label: 'Sub-Account ID', required: true, type: 'string', helpText: 'Your specific team sub-account.' },
    { key: 'clientId', label: 'Client ID (Test)', required: true, type: 'string' },
    { key: 'clientSecret', label: 'Private Key / Client Secret (Test)', required: true, type: 'password' }
  ],
  sessionConfig: {
    perform: async (z, bundle) => {
      // Exchange credentials using the CORRECT Sandbox URL
      const response = await z.request({
        method: 'POST',
        url: 'https://sandbox.nomba.com/v1/auth/token/issue',
        headers: {
          'Content-Type': 'application/json',
          'accountId': bundle.authData.accountId
        },
        body: {
          grant_type: 'client_credentials',
          client_id: bundle.authData.clientId,
          client_secret: bundle.authData.clientSecret
        }
      });

      return {
        sessionKey: response.data.data.access_token
      };
    }
  },
  // Test the token using the CORRECT Sandbox URL
  test: async (z, bundle) => {
    const response = await z.request({
      method: 'GET',
      url: `https://sandbox.nomba.com/v1/accounts`,
      headers: {
        'Authorization': `Bearer ${bundle.authData.sessionKey}`,
        'accountId': bundle.authData.accountId
      }
    });
    return response.data;
  },
  connectionLabel: 'Nomba ({{bundle.authData.accountId}})'
};