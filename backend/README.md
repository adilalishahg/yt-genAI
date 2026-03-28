# Backend API

Express.js backend with MongoDB, Redis, JWT authentication, and request logging.

## Features
- User authentication (register, login, logout)
- JWT token with cookie support
- Redis caching for sessions and token blacklist
- MongoDB fallback when Redis unavailable
- Request logging with user tracking
- Password hashing with bcrypt
- Input validation middleware
- CORS enabled

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`

3. Start Redis server:
```bash
redis-server
```

4. Run development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- POST `/api/auth/logout` - Logout user (Private)
- GET `/api/auth/me` - Get current user (Private)

### Users
- GET `/api/users` - Get all users (Admin)
- GET `/api/users/:id` - Get user by ID (Private)
- PUT `/api/users/:id` - Update user (Private)
- DELETE `/api/users/:id` - Delete user (Admin)
