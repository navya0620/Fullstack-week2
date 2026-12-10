# User Authentication API

Register and login API built with Node.js, Express, MongoDB, bcrypt and JWT.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGO_URI` and a long random `JWT_SECRET`
3. `npm run dev`

## Endpoints
| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | /api/auth/register | no | Create an account (password is hashed with bcrypt) |
| POST | /api/auth/login | no | Returns a JWT token |
| GET | /api/auth/me | Bearer token | Returns the logged-in user |

## Example
Register: `{ "name": "Navya", "email": "navya@example.com", "password": "secret123" }`
Login: `{ "email": "navya@example.com", "password": "secret123" }`
Protected request header: `Authorization: Bearer <token>`
## API Testing Screenshots

### 1. User Registration (POST)
![User Registration](screenshots/01-register.png)

### 2. User Login (POST)
![User Login](screenshots/02-login.png)

### 3. Duplicate Registration (POST)
![Duplicate Registration](screenshots/03-duplicate-register.png)

### 4. Invalid Login (POST)
![Invalid Login](screenshots/04-invalid-login.png)

### 5. Protected Route Without Token (GET)
![Unauthorized Access](screenshots/05-me-unauthorized.png)

### 6. Protected Route With Token (GET)
![Authorized Access](screenshots/06-me-authorized.png)

## Features Implemented

- User registration
- Password hashing using bcryptjs
- User login
- JWT token generation
- JWT authentication middleware
- Protected user profile route
- Duplicate email validation
- Invalid login handling