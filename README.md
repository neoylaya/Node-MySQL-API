# Node MySQL REST API

A backend REST API developed using Node.js and MySQL, featuring account management capabilities with JWT-based authentication, email verification flow, and role-based access control.

---

## Stack & Dependencies

- Node.js
- Express.js
- MySQL
- JSON Web Tokens (JWT)
- Nodemailer (with Ethereal Email for development testing)

---

## Key Features

- Account Registration with Email Verification Flow
- JWT Authentication using Access & Refresh Tokens
- Role-based Permissions (Admin and User roles)
- Password Recovery via Email (Forgot & Reset)
- Full Account CRUD (Create, Read, Update, Delete)

---

## Setup & Installation

### Requirements

- Node.js installed on your machine
- MySQL server running locally
- Postman or any API client for testing

### Configuration

Create a `config.json` file at the project root with the following structure:

```json
{
  "database": {
    "host": "localhost",
    "port": 3306,
    "user": "root",
    "password": "YOUR_PASSWORD",
    "database": "node_mysql_api"
  },
  "secret": "YOUR_SECRET_KEY",
  "emailFrom": "YOUR_EMAIL",
  "smtpOptions": {
    "host": "smtp.ethereal.email",
    "port": 587,
    "auth": {
      "user": "YOUR_EMAIL",
      "pass": "YOUR_PASSWORD"
    }
  }
}
```

### Running the Server

```bash
npm run start:dev
```

The server will be available at `http://localhost:4000`.

---

## API Testing Guide (Postman)

1. **Register an account** – Send a POST request to `/accounts/register` with user details in the request body
2. **Verify your email** – Open your Ethereal inbox, copy the token, then POST it to `/accounts/verify-email`
3. **Login** – POST to `/accounts/authenticate` and save the `jwtToken` from the response
4. **Make authenticated requests** – Pass the `jwtToken` as a Bearer Token under the Authorization header
5. **Update or Delete** – Use PUT or DELETE on `/accounts/:id` with your Bearer Token

---

## Important Notes

- `config.json` is listed in `.gitignore` and will not be committed — keep your credentials safe
- Ethereal Email is a testing service only; no actual emails are delivered
- Admin accounts have full access to all user data; standard users are limited to their own account
