module.exports = {
  key: 'create_checkout',
  noun: 'Checkout',
  display: {
    label: 'Create Checkout Link',
    description: 'Generates a secure Nomba checkout link for a customer to pay.'
  },
  operation: {
    // These are the fields the user will fill out in Zapier
    inputFields: [
      { key: 'customerEmail', label: 'Customer Email', type: 'string', required: true },
      { key: 'amount', label: 'Amount (in Naira)', type: 'string', required: true, helpText: 'We will automatically convert this to Kobo for the API.' },
      { key: 'description', label: 'Payment Description', type: 'string', required: false }
    ],
    perform: async (z, bundle) => {
      // 1. Convert Naira to Kobo
      const amountInKobo = parseFloat(bundle.inputData.amount) * 100;
      
      // 2. Generate a unique order reference
      const orderRef = `zap-${new Date().getTime()}`;

      // 3. Make the call to the Sandbox Checkout API
      const response = await z.request({
        method: 'POST',
        url: 'https://sandbox.nomba.com/v1/checkout/order',
        body: {
          order: {
            orderReference: orderRef,
            customerId: bundle.inputData.customerEmail,
            customerEmail: bundle.inputData.customerEmail,
            amount: amountInKobo,
            currency: "NGN",
            description: bundle.inputData.description || "NombaZap Automated Payment"
          }
        }
      });

      // Zapier requires us to return the data object
      return response.data;
    }
  }
};