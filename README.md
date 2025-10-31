# Chargebee React 3DS Payment Form

A React application demonstrating 3D Secure (3DS) payment processing using Chargebee's payment gateway. This project uses the Chargebee JS React wrapper to handle 3DS authentication for card payments.

## Features

- 3D Secure (3DS) payment authentication
- React-based payment form with Chargebee Card Component
- Express.js backend server for payment intent creation
- Support for customer billing address and payment method details
- Real-time payment status and error handling

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Chargebee account with API credentials

## Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd chargebee-react-3ds
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
VITE_CHARGEBEE_SITE=your-chargebee-site
CHARGEBEE_API_KEY=your-api-key
CHARGEBEE_GATEWAY_ACCOUNT_ID=your-gateway-account-id
VITE_CHARGEBEE_GATEWAY_ACCOUNT_ID=your-gateway-account-id
VITE_TEST_AMOUNT=50000
VITE_TEST_CURRENCY=ZAR
PORT=8787
```

4. Start the development server:

```bash
npm run dev
```

This will start both the Vite dev server (frontend) and the Express server (backend) concurrently.

The application will be available at:

- Frontend: http://localhost:5173 (or the port Vite assigns)
- Backend API: http://localhost:8787

## Project Structure

```
chargebee-react-3ds/
├── src/
│   ├── App.jsx          # Main React component with payment form
│   ├── App.css          # Component styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── server/
│   └── index.js         # Express server for payment intent creation
├── public/              # Static assets
└── package.json         # Dependencies and scripts
```

## Usage

1. Fill in the payment form with:

   - Name
   - Email (required for some gateways like Paystack)
   - Country code
   - Billing address (line 1, city, postal code)

2. Enter card details in the Chargebee Card Component

3. Click "Pay" to initiate the 3DS authentication flow

4. Complete the 3DS authentication in the popup/modal

5. View the payment status or any errors in the UI

## Available Scripts

- `npm run dev` - Start both frontend and backend development servers
- `npm run dev:vite` - Start only the Vite frontend server
- `npm run dev:server` - Start only the Express backend server
- `npm run build` - Build the production bundle
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## API Endpoints

### POST `/api/create-payment-intent`

Creates a payment intent on the Chargebee server.

**Request Body:**

```json
{
  "amount": 50000,
  "currency_code": "ZAR",
  "gateway_account_id": "gw_199JYUV0BNwj515KG",
  "payment_method_type": "card",
  "payment_initiator": "customer"
}
```

**Response:**

```json
{
  "id": "pi_xxx",
  "amount": 50000,
  "currency_code": "ZAR",
  "status": "created",
  ...
}
```

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Express.js** - Backend server
- **@chargebee/chargebee-js-react-wrapper** - Chargebee React integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Environment Variables

| Variable                            | Description                     | Required           |
| ----------------------------------- | ------------------------------- | ------------------ |
| `VITE_CHARGEBEE_SITE`               | Your Chargebee site name        | Yes                |
| `CHARGEBEE_API_KEY`                 | Your Chargebee API key          | Yes                |
| `CHARGEBEE_GATEWAY_ACCOUNT_ID`      | Gateway account ID              | Yes                |
| `VITE_CHARGEBEE_GATEWAY_ACCOUNT_ID` | Gateway account ID for frontend | Yes                |
| `VITE_TEST_AMOUNT`                  | Test payment amount (in cents)  | No                 |
| `VITE_TEST_CURRENCY`                | Test currency code              | No                 |
| `PORT`                              | Backend server port             | No (default: 8787) |

## Security Notes

- Never commit your `.env` file to version control
- Keep your API keys secure
- Use environment variables for all sensitive configuration
- This is a demo project - ensure proper security measures for production use

## License

This project is open source and available for public use.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
