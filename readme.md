# Node.js Authentication API Documentation

## Overview
This project implements a secure authentication system using Node.js, Express, and MySQL with Sequelize ORM. It provides JWT-based authentication with secure cookie storage.

## Tech Stack
- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JSON Web Tokens (JWT)
- bcryptjs
- cookie-parser

## Prerequisites
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- DBeaver or any MySQL client

## Installation
1. Clone the repository:
```bash
git clone <repository-url>
cd NODE-AUTH
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
````properties
PORT=4000
DB_NAME=node_auth_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key
````

## Database Setup
The application uses MySQL with Sequelize ORM. The database will be automatically initialized when you start the application, creating the following table:

### Users Table
- id (INT, Primary Key, Auto Increment)
- name (VARCHAR(100))
- email (VARCHAR(100), Unique)
- password (VARCHAR(255))
- isAccountVerified (BOOLEAN)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)

## API Endpoints

### Authentication Routes

#### Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
}
```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
```json
{
    "email": "test@example.com",
    "password": "password123"
}
```

#### Logout User (Protected Route)
- **POST** `/api/auth/logout`
- **Headers:** Authorization: Bearer {token}

## Security Features
- Password hashing using bcryptjs
- JWT-based authentication
- HTTP-only cookies
- Protected routes middleware
- Email validation
- Unique email constraints

## Project Structure
```
NODE-AUTH/
├── config/
│   └── db.js           # Database configuration
├── controllers/
│   └── authController.js # Authentication logic
├── middleware/
│   └── authMiddleware.js # JWT verification
├── models/
│   └── User.js         # User model definition
├── routes/
│   └── authRoutes.js   # Route definitions
├── .env                # Environment variables
├── package.json        # Project dependencies
└── server.js          # Application entry point
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## Testing with Postman
Import the provided Postman collection to test the APIs:
1. Create a new collection
2. Import the following endpoints:
   - Register: POST `/api/auth/register`
   - Login: POST `/api/auth/login`
   - Logout: POST `/api/auth/logout`

## Error Handling
The API returns appropriate HTTP status codes:
- 200: Success
- 201: Resource created
- 400: Bad request
- 401: Unauthorized
- 500: Server error

## Contributing
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License
This project is licensed under the MIT License.