#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Git Repository Setup ===${NC}\n"

# Check if git is initialized
if [ ! -d .git ]; then
    echo -e "${GREEN}Initializing git repository...${NC}"
    git init
else
    echo -e "${GREEN}Git repository already initialized${NC}"
fi

# Add all files
echo -e "\n${GREEN}Adding files to git...${NC}"
git add .

# Create initial commit
echo -e "\n${GREEN}Creating initial commit...${NC}"
git commit -m "chore: initial commit with complete project setup

- Added frontend with React, TypeScript, Vite
- Added backend with Node.js, Express, MongoDB
- Implemented authentication system
- Added testing setup (Vitest, Jest)
- Added CI/CD pipelines (GitHub Actions)
- Added comprehensive documentation
- Configured linting and type checking"

# Check if remote exists
if git remote | grep -q origin; then
    echo -e "\n${BLUE}Remote 'origin' already exists${NC}"
    git remote -v
else
    echo -e "\n${RED}No remote repository configured${NC}"
    echo -e "${BLUE}To add a remote repository, run:${NC}"
    echo -e "git remote add origin <your-repository-url>"
fi

echo -e "\n${GREEN}=== Setup Complete! ===${NC}\n"
echo -e "${BLUE}Next steps:${NC}"
echo "1. Create a repository on GitHub"
echo "2. Add remote: git remote add origin <your-repo-url>"
echo "3. Push code: git push -u origin main"
echo ""
echo -e "${BLUE}Or if remote is already added:${NC}"
echo "git push -u origin main"
