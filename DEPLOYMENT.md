# Deployment Guide

This guide covers different deployment options for the Resume Builder application.

## Table of Contents
- [Local Development](#local-development)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Environment Variables](#environment-variables)

## Local Development

### Prerequisites
- Node.js 18+
- MongoDB
- Redis

### Steps

1. **Install Dependencies**
```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

2. **Configure Environment**
```bash
# Copy example env files
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# Edit .env files with your configuration
```

3. **Start Services**
```bash
# Start MongoDB (if not running)
mongod

# Start Redis (if not running)
redis-server

# Start Backend
cd backend
npm run dev

# Start Frontend (in new terminal)
cd frontend
npm run dev
```

4. **Access Application**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Docker Deployment

### Prerequisites
- Docker
- Docker Compose

### Steps

1. **Build and Start Containers**
```bash
docker-compose up -d
```

2. **View Logs**
```bash
docker-compose logs -f
```

3. **Stop Containers**
```bash
docker-compose down
```

4. **Access Application**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017
- Redis: localhost:6379

### Production Docker Build

```bash
# Build images
docker-compose -f docker-compose.yml build

# Push to registry
docker tag resume-builder-frontend:latest your-registry/resume-builder-frontend:latest
docker tag resume-builder-backend:latest your-registry/resume-builder-backend:latest
docker push your-registry/resume-builder-frontend:latest
docker push your-registry/resume-builder-backend:latest
```

## Cloud Deployment

### Vercel (Frontend)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
cd frontend
vercel --prod
```

3. **Configure Environment Variables**
- Go to Vercel Dashboard
- Add `VITE_API_URL` with your backend URL

### Heroku (Backend)

1. **Install Heroku CLI**
```bash
# Install from https://devcenter.heroku.com/articles/heroku-cli
```

2. **Create App**
```bash
cd backend
heroku create your-app-name
```

3. **Add MongoDB**
```bash
heroku addons:create mongolab:sandbox
```

4. **Add Redis**
```bash
heroku addons:create heroku-redis:hobby-dev
```

5. **Configure Environment**
```bash
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production
```

6. **Deploy**
```bash
git push heroku main
```

### AWS (Full Stack)

#### Frontend (S3 + CloudFront)

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Upload to S3**
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

3. **Configure CloudFront**
- Create CloudFront distribution
- Point to S3 bucket
- Configure custom domain

#### Backend (EC2 or ECS)

**EC2 Deployment:**

1. **Launch EC2 Instance**
- Ubuntu 22.04 LTS
- t2.micro or larger
- Configure security groups (ports 22, 80, 443, 5000)

2. **SSH into Instance**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Dependencies**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt update
sudo apt install -y mongodb-org

# Install Redis
sudo apt install -y redis-server

# Install PM2
sudo npm install -g pm2
```

4. **Deploy Application**
```bash
# Clone repository
git clone your-repo-url
cd your-repo/backend

# Install dependencies
npm ci --production

# Configure environment
cp .env.example .env
nano .env

# Start with PM2
pm2 start server.js --name resume-builder-api
pm2 save
pm2 startup
```

5. **Configure Nginx**
```bash
sudo apt install -y nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/resume-builder
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/resume-builder /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **Setup SSL with Let's Encrypt**
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Digital Ocean (App Platform)

1. **Create App**
- Go to Digital Ocean App Platform
- Connect GitHub repository
- Configure build settings

2. **Frontend Configuration**
```yaml
name: frontend
build_command: npm run build
output_dir: dist
environment_slug: node-js
```

3. **Backend Configuration**
```yaml
name: backend
build_command: npm install
run_command: npm start
environment_slug: node-js
envs:
  - key: NODE_ENV
    value: production
  - key: JWT_SECRET
    value: ${JWT_SECRET}
```

4. **Add Database**
- Add MongoDB managed database
- Add Redis managed database
- Configure connection strings

## Environment Variables

### Frontend (.env)
```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=Resume Builder
```

### Backend (.env)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://username:password@host:port/database
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d
CORS_ORIGIN=https://yourdomain.com
```

## Monitoring and Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
pm2 status
```

### Docker Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Health Checks
- Frontend: http://your-domain/health
- Backend: http://your-api-domain/health

## Backup and Recovery

### MongoDB Backup
```bash
mongodump --uri="mongodb://localhost:27017/resume-builder" --out=/backup/$(date +%Y%m%d)
```

### Redis Backup
```bash
redis-cli BGSAVE
cp /var/lib/redis/dump.rdb /backup/redis-$(date +%Y%m%d).rdb
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
```bash
# Find process using port
lsof -i :5000
# Kill process
kill -9 <PID>
```

2. **MongoDB Connection Failed**
- Check MongoDB is running: `sudo systemctl status mongod`
- Verify connection string in .env
- Check firewall rules

3. **Redis Connection Failed**
- Check Redis is running: `sudo systemctl status redis`
- Verify Redis host and port
- Check authentication if enabled

4. **Build Failures**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear build cache: `npm run clean`
- Check Node.js version: `node --version`

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set secure cookie flags
- [ ] Enable rate limiting
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Configure Redis password
- [ ] Set up firewall rules
- [ ] Regular security audits: `npm audit`

## Performance Optimization

- Enable gzip compression
- Use CDN for static assets
- Implement Redis caching
- Optimize database queries
- Enable HTTP/2
- Minify and bundle assets
- Use lazy loading
- Implement pagination

## Support

For issues and questions:
- GitHub Issues: [repository-url]/issues
- Documentation: [repository-url]/wiki
