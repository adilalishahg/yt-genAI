# Quick Start Guide

Get the Resume Builder application up and running in minutes!

## 🚀 Quick Setup (5 minutes)

### Option 1: Docker (Recommended)

```bash
# Clone repository
git clone <your-repo-url>
cd yt-GENAI

# Start all services
docker-compose up -d

# Access application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

### Option 2: Local Development

```bash
# Clone repository
git clone <your-repo-url>
cd yt-GENAI

# Setup environment files
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# Install and start frontend
cd frontend
npm install
npm run dev

# In new terminal - Install and start backend
cd backend
npm install
npm run dev

# Access application
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
```

## 📋 Prerequisites

### For Docker Setup
- Docker Desktop installed
- 4GB RAM minimum

### For Local Setup
- Node.js 18+ installed
- MongoDB running (local or cloud)
- Redis running (local or cloud)

## 🔧 Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-builder
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=change-this-secret-key
```

## ✅ Verify Installation

1. **Check Backend Health**
```bash
curl http://localhost:5000/health
# Should return: {"status":"ok"}
```

2. **Check Frontend**
- Open http://localhost:5173 (or 3000 for Docker)
- You should see the home page

3. **Test Registration**
- Click "Register"
- Fill in the form
- Submit and verify redirect to dashboard

## 🧪 Run Tests

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test
```

## 📚 Next Steps

1. Read [README.md](README.md) for detailed documentation
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
3. Review [CONTRIBUTING.md](CONTRIBUTING.md) to contribute

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in backend/.env
- For Docker: MongoDB starts automatically

### Redis Connection Error
- Ensure Redis is running
- Check Redis host/port in backend/.env
- For Docker: Redis starts automatically

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 💡 Tips

- Use Docker for easiest setup
- Check logs: `docker-compose logs -f`
- Stop services: `docker-compose down`
- Restart services: `docker-compose restart`

## 🎯 Default Credentials

No default credentials - create your own account via registration!

## 📞 Need Help?

- Check [README.md](README.md) for detailed docs
- Open an issue on GitHub
- Review existing issues for solutions

Happy coding! 🎉
