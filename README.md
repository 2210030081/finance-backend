# Finance Backend

This project is a finance backend built using Node.js, Express, and MongoDB.
It is meant to handle users, transactions, and basic dashboard data.

## Overview

This project is built to support a simple finance dashboard backend.
I have implemented user management, role-based access, transaction CRUD, and a summary endpoint.
The backend uses JWT login for authentication and MongoDB for storing data.

## Features

- User creation with roles: `admin`, `analyst`, `viewer`
- Transaction create, read, update, delete
- Role-based access control for protected routes
- JWT authentication for login
- Dashboard endpoint for total income, total expense, and net balance

## Tech stack

- Node.js
- Express
- MongoDB
- Mongoose
- jsonwebtoken

## Setup

1. Run `npm install`
2. Create a `.env` file with:
   - `MONGO_URI`
   - `JWT_SECRET`
3. Start the server with `npx nodemon index.js`

## API endpoints

- `POST /api/users` - create a new user
- `GET /api/users` - list users
- `PUT /api/users/:id` - update user role or status
- `POST /api/transactions` - create a new transaction
- `GET /api/transactions` - get transactions, with optional filters
- `PUT /api/transactions/:id` - update a transaction
- `DELETE /api/transactions/:id` - delete a transaction
- `POST /api/login` - login with email and get a JWT token
- `GET /api/dashboard/summary` - get total income, total expense, and net balance

## Authentication

The login endpoint returns a JWT token when you send a POST request with an email.
To use the token, include it in the Authorization header like this: `Authorization: Bearer <your_token>`.
Protected routes, like the transaction endpoints, require this token to work.

## Notes

- The login endpoint returns a JWT token that can be used for protected routes.
- Role-based access is enforced on transaction routes.
- The summary route gives basic financial totals and balance.
- This project is designed as a backend API for a finance dashboard, not a full frontend app.

## Design Notes

The project is structured into routes, controllers, models, and middleware.
Routes handle the API paths, controllers manage the logic, models define the data structure, and middleware handles things like authentication and authorization.
Authentication and authorization are done using middleware that checks the JWT token and user roles.
