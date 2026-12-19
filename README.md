# ShopSphere

A full-stack MERN e-commerce application with customer shopping and admin management.

## Features

- Email OTP registration and password reset
- Google login and JWT authentication
- Product search, categories and filters by category
- Cart, checkout and order history
- Admin product, inventory and order management
- Cloudinary image uploads and Brevo emails

## Tech Stack

**Frontend:** React, Vite, Redux Toolkit, Tailwind CSS  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Deployment:** Vercel and Render

## Getting Started

Install Node.js and configure MongoDB, Cloudinary, Brevo and Google OAuth credentials.

```bash
cd backend
npm install
npm run dev
```

In another terminal

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a backend `.env` file using your own credentials.

```dotenv
MONGO_URL=<connection-string>
PORT=7000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=<secret>
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=<different-secret>
REFRESH_TOKEN_EXPIRY=7d

CLOUDINARY_CLOUDNAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>

GOOGLE_CLIENT_ID=<client-id>
GOOGLE_CLIENT_SECRET=<client-secret>
# Only if your Google integration uses a refresh token
GOOGLE_REFRESH_TOKEN=<refresh-token>

BREVO_API_KEY=<api-key>
BREVO_SENDER_EMAIL=<verified-sender-email>
BREVO_SENDER_NAME=ShopSphere
```

Match variable names and expiry formats to your backend code.

Create a frontend `.env` file.

```dotenv
VITE_API_URL=http://localhost:7000/api/v1
VITE_GOOGLE_CLIENT_ID=<google-client-id>
# If using Auth0
VITE_AUTH0_DOMAIN=<tenant>.auth0.com
VITE_AUTH0_CLIENT_ID=<auth0-client-id>
```

Vite exposes `VITE_` variables to the browser. Never set `VITE_AUTH0_CLIENT_SECRET` or other secrets. Keep secrets out of Git.

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Set the deployed frontend origin in `FRONTEND_URL` and configure secure cookies for production. Keep all secrets out of Git.

## Future Features

- Photo-based product search using AI
- Online payment gateway integration
- Product ratings and reviews
- Wishlist and saved items
- Live order tracking
- Sales analytics dashboard for admins
