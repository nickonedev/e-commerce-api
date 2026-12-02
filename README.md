# E-commerce API

A backend API for an e-commerce application, with a basic web client. The project includes user authentication, product management, shopping cart workflows, checkout, Stripe integration, and administrative operations.

## Features

### Customer workflows

- Register and log in
- JWT-based authentication
- Password hashing
- Browse products and product details
- Add and remove cart items
- Update product quantities
- Checkout with Stripe payment integration

### Administration

- Create, update, and delete products
- Manage prices and inventory
- View orders

## Tech stack

- **Runtime:** Node.js
- **Backend:** Express 4
- **Database:** MySQL
- **ORM:** Sequelize
- **Authentication:** JSON Web Tokens
- **Password hashing:** bcrypt
- **Payments:** Stripe
- **Configuration:** dotenv
- **Client:** HTML and CSS

## Getting started

### Prerequisites

- Node.js and npm
- MySQL
- Stripe account and API credentials for payment functionality

### Installation

```bash
git clone https://github.com/nick-0037/e-commerce-api.git
cd e-commerce-api
npm install
```

### Environment variables

Create a `.env` file in the project root and provide the database and service credentials used by the application:

```env
DB_USER=your_database_user
DB_PASS=your_database_password
DB_PORT=3306
DB_NAME=your_database_name
DB_HOST=localhost

JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Keep secrets out of version control. Use test-mode Stripe credentials for local development.

### Run locally

```bash
npm run dev
```

The development script starts `index.js` using Node's watch mode.

## Main application areas

| Area | Capabilities |
| --- | --- |
| Authentication | Registration, login, JWT authentication, password hashing |
| Products | Product browsing and administration |
| Cart | Add, remove, and update cart quantities |
| Checkout | Stripe payment integration |
| Orders | Administrative order viewing |

## What this project demonstrates

- Building an Express backend around e-commerce workflows
- Integrating a MySQL database through Sequelize
- Implementing authentication and password hashing
- Connecting an application to a payment provider
- Separating customer and administrative capabilities

## Project reference

This project was inspired by the [roadmap.sh E-commerce API challenge](https://roadmap.sh/projects/ecommerce-api).
