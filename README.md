# Resume Builder Application

A full-stack resume builder application with authentication, built with React, Node.js, Express, MongoDB, and Redis.

## 🚀 Features

- User authentication (Register/Login)
- Password strength validation
- JWT-based authorization
- Redis caching for performance
- Resume builder functionality
- Responsive UI design
- Form validation with Zod
- CI/CD pipeline with GitHub Actions

## 📁 Project Structure

```
.
├── frontend/          # React + TypeScript + Vite
│   ├── src/
│   │   ├── features/  # Feature-based modules
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── pages/
│   └── tests/
├── backend/           # Node.js + Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── config/
│   └── tests/
└── .github/
    └── workflows/     # CI/CD pipelines
```

## 🛠️ Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- React Router
- Formik + Zod
- Vitest + Testing Library

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- Redis
- JWT
- Jest + Supertest

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB
- Redis

### Setup

1. Clone the repository
```bash
git clone <repository-url>
cd yt-GENAI
```

2. Install frontend dependencies
```bash
cd frontend
npm install
```

3. Install backend dependencies
```bash
cd backend
npm install
```

4. Configure environment variables

Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-builder
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## 🚀 Running the Application

### Development Mode

Frontend:
```bash
cd frontend
npm run dev
```

Backend:
```bash
cd backend
npm run dev
```

### Production Build

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

Backend:
```bash
cd backend
npm start
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test                # Run tests once
npm run test:watch      # Watch mode
npm run test:coverage   # With coverage
```

### Backend Tests
```bash
cd backend
npm test                # Run tests with coverage
npm run test:watch      # Watch mode
```

## 🔍 Code Quality

### Linting
```bash
# Frontend
cd frontend
npm run lint

# Backend
cd backend
npm run lint
```

### Type Checking
```bash
cd frontend
npm run type-check
```

## 🚢 CI/CD Pipeline

The project uses GitHub Actions for continuous integration and deployment:

- **CI Pipeline** (`ci.yml`):
  - Runs on push to `main` and `develop` branches
  - Tests on Node.js 18.x and 20.x
  - Runs linting, type checking, and tests
  - Generates coverage reports
  - Builds production artifacts
  - Deploys to production (main branch only)

- **PR Checks** (`pr-checks.yml`):
  - Validates PR titles (semantic versioning)
  - Checks for merge conflicts
  - Validates file sizes
  - Runs code quality checks

## 📝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Ensure all tests pass
5. Submit a pull request

### Commit Convention
Follow semantic commit messages:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `test:` Test updates
- `refactor:` Code refactoring
- `chore:` Maintenance tasks

## 📄 License

ISC

## 👥 Authors

Your Team
