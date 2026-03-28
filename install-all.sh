#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}  Installing All Dependencies  ${NC}"
echo -e "${BLUE}================================${NC}\n"

# Check Node.js
echo -e "${YELLOW}Checking Node.js version...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js is not installed!${NC}"
    echo "Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}Node.js version: $NODE_VERSION${NC}\n"

# Install Frontend Dependencies
echo -e "${BLUE}Installing Frontend Dependencies...${NC}"
cd frontend
if [ -f "package.json" ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Frontend dependencies installed successfully${NC}\n"
    else
        echo -e "${RED}✗ Frontend installation failed${NC}\n"
        exit 1
    fi
else
    echo -e "${RED}package.json not found in frontend directory${NC}\n"
    exit 1
fi
cd ..

# Install Backend Dependencies
echo -e "${BLUE}Installing Backend Dependencies...${NC}"
cd backend
if [ -f "package.json" ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Backend dependencies installed successfully${NC}\n"
    else
        echo -e "${RED}✗ Backend installation failed${NC}\n"
        exit 1
    fi
else
    echo -e "${RED}package.json not found in backend directory${NC}\n"
    exit 1
fi
cd ..

# Setup Environment Files
echo -e "${BLUE}Setting up environment files...${NC}"

if [ ! -f "frontend/.env" ]; then
    if [ -f "frontend/.env.example" ]; then
        cp frontend/.env.example frontend/.env
        echo -e "${GREEN}✓ Created frontend/.env${NC}"
    fi
fi

if [ ! -f "backend/.env" ]; then
    if [ -f "backend/.env.example" ]; then
        cp backend/.env.example backend/.env
        echo -e "${GREEN}✓ Created backend/.env${NC}"
    fi
fi

echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}  Installation Complete! 🎉    ${NC}"
echo -e "${GREEN}================================${NC}\n"

echo -e "${YELLOW}Next steps:${NC}"
echo "1. Configure environment variables in .env files"
echo "2. Start MongoDB: mongod"
echo "3. Start Redis: redis-server"
echo "4. Start backend: cd backend && npm run dev"
echo "5. Start frontend: cd frontend && npm run dev"
echo ""
echo -e "${BLUE}Or use Docker:${NC}"
echo "docker-compose up -d"
