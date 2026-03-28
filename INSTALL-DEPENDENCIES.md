# Install Dependencies

Follow these steps to install all required dependencies for the project.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

### 1. Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:
- React, TypeScript, Vite
- Testing libraries (Vitest, Testing Library)
- Form libraries (Formik, Zod)
- All other frontend dependencies

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- Express, MongoDB, Redis clients
- Testing libraries (Jest, Supertest)
- Authentication libraries (JWT, bcrypt)
- All other backend dependencies

## Verify Installation

### Frontend
```bash
cd frontend

# Check for errors
npm run type-check

# Run linter
npm run lint

# Run tests (may need to install deps first)
npm test
```

### Backend
```bash
cd backend

# Run linter
npm run lint

# Run tests
npm test
```

## Common Issues

### Issue: Module not found errors

**Solution**: Delete node_modules and reinstall
```bash
# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors in test files

**Solution**: Install testing type definitions
```bash
cd frontend
npm install --save-dev @types/node vitest @testing-library/react @testing-library/jest-dom
```

### Issue: Vitest not found

**Solution**: Vitest is installed as dev dependency
```bash
cd frontend
npm install --save-dev vitest@latest @vitest/coverage-v8@latest
```

### Issue: Permission errors (Linux/Mac)

**Solution**: Use sudo or fix npm permissions
```bash
sudo npm install
# OR
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

### Issue: Network/proxy errors

**Solution**: Configure npm registry
```bash
npm config set registry https://registry.npmjs.org/
npm config set strict-ssl false  # Only if behind corporate proxy
```

## Optional: Install Globally Used Tools

```bash
# TypeScript
npm install -g typescript

# Nodemon (for backend development)
npm install -g nodemon

# PM2 (for production)
npm install -g pm2
```

## Docker Alternative

If you prefer not to install dependencies locally, use Docker:

```bash
# Build and start all services
docker-compose up -d

# This will:
# - Install all dependencies in containers
# - Start MongoDB and Redis
# - Start frontend and backend
```

## Verify Everything Works

### Start Development Servers

**Frontend:**
```bash
cd frontend
npm run dev
# Should start on http://localhost:5173
```

**Backend:**
```bash
cd backend
npm run dev
# Should start on http://localhost:5000
```

### Run Tests

**Frontend:**
```bash
cd frontend
npm test
```

**Backend:**
```bash
cd backend
npm test
```

## Next Steps

After successful installation:
1. Copy environment files: `cp .env.example .env`
2. Configure environment variables
3. Start development servers
4. Begin development!

## Getting Help

If you encounter issues:
1. Check Node.js version: `node --version` (should be 18+)
2. Check npm version: `npm --version`
3. Clear npm cache: `npm cache clean --force`
4. Try with yarn: `yarn install`
5. Check GitHub issues for similar problems

## Package Versions

The project uses these major versions:
- Node.js: 18+ or 20+
- React: 19.x
- TypeScript: 5.9.x
- Vite: 8.x
- Vitest: 2.x
- Express: 5.x
- MongoDB: 9.x (mongoose)
- Jest: 29.x

All dependencies are specified in `package.json` files.
