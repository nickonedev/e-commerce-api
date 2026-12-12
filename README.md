# E-commerce API

> An online-store backend with authentication, role-based administration, shopping carts and Stripe payments, plus a lightweight web client.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

## Overview

This project covers the full purchase flow of an online store: customers register, browse and search the catalog, fill a cart and pay with Stripe; administrators manage products, prices and stock. Payment results arrive through a signed Stripe webhook, which updates the cart's payment status, so the order state never depends on the browser.

## Payment flow

```mermaid
sequenceDiagram
    participant U as Customer
    participant A as API
    participant S as Stripe
    U->>A: POST /api/create-payment-intent/:userId
    A->>S: Create PaymentIntent (userId in metadata)
    S-->>A: client_secret
    A-->>U: client_secret
    U->>S: Confirm card payment (Stripe.js)
    S->>A: POST /webhook/webhook (signed event)
    A->>A: Verify signature and mark the cart completed or cancelled
```

## Features

**Customers**
- Registration and login with bcrypt-hashed passwords and JWT
- Product listing and search
- Cart: add items with quantities, view, remove items, clear
- Checkout with Stripe PaymentIntents

**Administrators**
- Role-based access (`admin` role in the JWT)
- Create products and update prices and inventory
- Admin dashboard page

**Engineering**
- Ownership checks: users can only read or change their own cart and payments
- Layered structure: routes → controllers → services → Sequelize models
- Request validation with express-validator and a central error handler
- Versioned database migrations and seeders with sequelize-cli
- Stripe webhook signature verification using the raw request body

## Tech stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js |
| Framework | Express 4 |
| Database | MySQL |
| ORM | Sequelize (migrations and seeders) |
| Auth | JSON Web Tokens, bcrypt |
| Payments | Stripe |
| Client | HTML, CSS, vanilla JavaScript |

## API endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/register` | Public | Create an account |
| POST | `/api/login` | Public | Get a JWT |
| GET | `/api/user` | Token | Current user from the token |
| GET | `/api/products` | Public | List products |
| GET | `/api/products/search` | User | Search products |
| POST | `/api/products` | Admin | Create a product |
| PATCH | `/api/products/:id/price` | Admin | Update a price |
| PATCH | `/api/products/:id/inventory` | Admin | Update stock |
| GET | `/api/cart/:userId` | Owner | Get the cart |
| POST | `/api/cart/:userId` | Owner | Add an item |
| DELETE | `/api/cart/:userId/:productId` | Owner | Remove an item |
| GET | `/api/cart/:userId/clear` | Owner | Empty the cart |
| POST | `/api/create-payment-intent/:userId` | Owner | Start a Stripe payment |
| POST | `/webhook/webhook` | Stripe | Receive payment events |

**Owner** routes require a token whose user matches `:userId`; any other user gets `403`.

The web client is served at `/`, `/login`, `/register` and `/admin`.

## Getting started

### Prerequisites

- Node.js and npm
- MySQL
- A Stripe account in test mode

### Installation

```bash
git clone https://github.com/nickonedev/e-commerce-api.git
cd e-commerce-api
npm install
```

### Environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_database_user
DB_PASS=your_database_password
DB_NAME=your_database_name

JWT_SECRET=your_jwt_secret
STRIPE_SECRET=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Database setup

```bash
npx sequelize-cli db:migrate --config config/config.js
npx sequelize-cli db:seed:all --config config/config.js
```

### Run

```bash
npm run dev
```

The app runs on `http://localhost:3000`. To receive webhooks locally, forward them with the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/webhook/webhook
```

## Author

**Nick Sanchez**, Backend Developer
[GitHub](https://github.com/nickonedev) · [LinkedIn](https://www.linkedin.com/in/nick-sanchez-277990314/)
