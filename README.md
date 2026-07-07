# NombaZap

NombaZap is a custom Zapier integration that brings enterprise-grade Nomba payment automation to the informal economy. It allows small business owners and merchants to generate payment links and track customer payments automatically using everyday tools (like Google Forms and Sheets) without writing a single line of code.

## Key Features

*   **Automated Checkout:** Instantly generate secure Nomba payment links triggered by everyday apps (e.g., Google Forms). 
*   **Real-time Notifications:** Securely catch successful payments via HMAC-SHA256 verified webhooks to trigger downstream actions (like logging to Google Sheets).
*   **Smart Currency Handling:** Automated conversion from NGN (Naira) to Kobo to ensure API compatibility and prevent floating-point calculation errors.
*   **Enterprise Security:** Full OAuth 2.0 integration and webhook signature verification for secure, tamper-proof transactions.

## Getting Started

### Prerequisites
- A Nomba Sandbox account (for testing).
- A Zapier developer account.
- Node.js installed on your local machine.

### Installation & Deployment

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/](https://github.com/)[summydev]/nombazap.git
   cd nombazap

 


2. **Install dependencies:**
```bash
npm install

```


3. **Deploy to Zapier:**
```bash
npx zapier-platform-cli push

```



## Integration Flow (MVP)

The current MVP utilizes free tools to demonstrate the architecture:

1. **Trigger:** A customer submits an order via a Google Form.
2. **Action:** NombaZap processes the amount (converting to Kobo) and generates a unique Checkout Link.
3. **Delivery:** The link is automatically emailed to the customer via Gmail.
4. **Verification & Logging:** Upon payment, the Nomba Webhook Engine verifies the transaction signature and logs the data instantly to a Google Sheet.

*Note: Future development will transition the notification system from Gmail to a WhatsApp Business bot, allowing merchants to handle end-to-end checkout without leaving their chats.*

## Built For

This project was developed for the **DevCareer x Nomba Hackathon 2026** by Team Rhodium to bridge the digital financial gap in Nigerian commerce.

## License

MIT

 
```