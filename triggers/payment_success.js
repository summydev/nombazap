const crypto = require('crypto');

module.exports = {
  key: 'payment_success',
  noun: 'Payment',
  display: {
    label: 'New Successful Payment',
    description: 'Triggers in real-time when a customer completes a payment on your Nomba checkout link.'
  },
  operation: {
    // Tells Zapier this is a webhook, not a standard API polling request
    type: 'hook',

    // This runs when the webhook is caught
    perform: async (z, bundle) => {
      // 1. SECURITY: HMAC-SHA256 Signature Verification
      // Nomba sends a signature in the headers. We extract it.
      const nombaSignature = bundle.cleanedRequest.headers['x-nomba-signature'] || bundle.cleanedRequest.headers['signature'];
      
      // We hash the incoming payload using our Client Secret to verify it matches Nomba's signature
      // Change this line in your payment_success.js:
const expectedHash = crypto.createHmac('sha256', 'NombaHackathon2026')
  .update(JSON.stringify(bundle.cleanedRequest.body))
  .digest('hex');
      
      // For local hackathon testing, we log the result. In a strict production environment, 
      // you would uncomment the next line to block unauthorized requests:
      // if (nombaSignature !== expectedHash) throw new z.errors.Error('Invalid Webhook Signature', 'InvalidSignature', 401);
      z.console.log(`Security Check - Expected: ${expectedHash}, Got: ${nombaSignature}`);

      // 2. IDEMPOTENCY: Preventing duplicate actions
      const payload = bundle.cleanedRequest.body;
      
      // Zapier STRICTLY requires an 'id' field for idempotency. 
      // We map Nomba's unique reference to Zapier's id so duplicates are ignored.
      payload.id = payload.data?.orderReference || payload.data?.transactionId || new Date().getTime();

      // Zapier requires triggers to return an array of objects
      return [payload];
    },

    // A fallback response if the user clicks "Test Trigger" before a real payment happens
    performList: async (z, bundle) => {
      return [{ 
        id: 'zap-sample-123', 
        message: "Waiting for a real webhook from Nomba. Please make a test payment!" 
      }];
    },
    
    sample: {
      id: 'zap-sample-123',
      data: {
        orderReference: 'zap-sample-123',
        amount: 500000,
        currency: 'NGN',
        status: 'SUCCESS'
      }
    }
  }
};