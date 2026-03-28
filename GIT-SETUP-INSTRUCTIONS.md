# Git Setup and Push Instructions

## Step 1: Install Git (if not installed)

### Windows
1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. Use default settings
4. Restart your terminal/IDE

### Verify Installation
```bash
git --version
```

## Step 2: Initialize Git Repository

```bash
# Navigate to project root
cd c:\projects\practive\yt-GENAI

# Initialize git
git init

# Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Create .gitignore (Already Created)

The `.gitignore` file is already created with proper exclusions.

## Step 4: Stage All Files

```bash
# Add all files to staging
git add .

# Check status
git status
```

## Step 5: Create Initial Commit

```bash
git commit -m "chore: initial commit with complete project setup

- Added frontend with React, TypeScript, Vite
- Added backend with Node.js, Express, MongoDB
- Implemented authentication system with JWT
- Added password strength validation
- Added testing setup (Vitest for frontend, Jest for backend)
- Added CI/CD pipelines with GitHub Actions
- Added comprehensive documentation
- Configured linting and type checking
- Added Docker support
- Separated concerns (hooks, components, services)"
```

## Step 6: Create GitHub Repository

1. Go to https://github.com
2. Click "New Repository"
3. Name it (e.g., "resume-builder")
4. Don't initialize with README (we already have one)
5. Click "Create Repository"

## Step 7: Add Remote and Push

```bash
# Add remote (replace with your repository URL)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Verify remote
git remote -v

# Create main branch and push
git branch -M main
git push -u origin main
```

## Step 8: Verify CI/CD Pipeline

After pushing:
1. Go to your GitHub repository
2. Click "Actions" tab
3. You should see the CI/CD pipeline running
4. Wait for it to complete (green checkmark)

## Alternative: Using GitHub Desktop

If you prefer a GUI:

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in
3. Click "Add" → "Add Existing Repository"
4. Select your project folder
5. Click "Publish Repository"
6. Choose repository name and visibility
7. Click "Publish"

## Troubleshooting

### Authentication Issues

If you get authentication errors:

**Option 1: Personal Access Token (Recommended)**
1. Go to GitHub Settings → Developer Settings → Personal Access Tokens
2. Generate new token (classic)
3. Select scopes: `repo`, `workflow`
4. Copy the token
5. Use token as password when pushing

**Option 2: SSH Key**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH Keys → New SSH Key

# Change remote to SSH
git remote set-url origin git@github.com:YOUR-USERNAME/YOUR-REPO-NAME.git
```

### Large Files Error

If you get "file too large" error:
```bash
# Check file sizes
find . -type f -size +50M -not -path "*/node_modules/*"

# Add large files to .gitignore
echo "path/to/large/file" >> .gitignore
git rm --cached path/to/large/file
git commit -m "Remove large file"
```

### Merge Conflicts

If you initialized GitHub repo with README:
```bash
git pull origin main --allow-unrelated-histories
# Resolve conflicts if any
git push origin main
```

## Post-Push Checklist

- [ ] Repository is visible on GitHub
- [ ] CI/CD pipeline is running
- [ ] README.md displays correctly
- [ ] All files are present
- [ ] No sensitive data (passwords, keys) in commits
- [ ] .env files are not committed (check .gitignore)

## Branch Strategy (Recommended)

```bash
# Create develop branch
git checkout -b develop
git push -u origin develop

# For new features
git checkout -b feat/feature-name
# Make changes
git add .
git commit -m "feat: add feature description"
git push -u origin feat/feature-name
# Create Pull Request on GitHub

# For bug fixes
git checkout -b fix/bug-description
# Make changes
git add .
git commit -m "fix: bug description"
git push -u origin fix/bug-description
# Create Pull Request on GitHub
```

## Commit Message Convention

Follow semantic commit messages:

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Maintenance tasks
perf: Performance improvements
ci: CI/CD changes
```

Examples:
```bash
git commit -m "feat: add password strength indicator"
git commit -m "fix: resolve login validation issue"
git commit -m "docs: update deployment guide"
git commit -m "test: add auth hook tests"
```

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# View changes
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Create and switch to new branch
git checkout -b branch-name

# Switch branches
git checkout branch-name

# Pull latest changes
git pull origin main

# View remotes
git remote -v

# Remove file from git but keep locally
git rm --cached filename
```

## Next Steps After Push

1. **Enable Branch Protection**
   - Go to Settings → Branches
   - Add rule for `main` branch
   - Require PR reviews
   - Require status checks to pass

2. **Add Collaborators**
   - Go to Settings → Collaborators
   - Add team members

3. **Configure Secrets**
   - Go to Settings → Secrets and Variables → Actions
   - Add: `JWT_SECRET`, `MONGODB_URI`, etc.

4. **Setup Deployment**
   - Follow [DEPLOYMENT.md](DEPLOYMENT.md)
   - Configure deployment secrets

5. **Add Badges to README**
   ```markdown
   ![CI/CD](https://github.com/USERNAME/REPO/workflows/CI%2FCD%20Pipeline/badge.svg)
   ![Tests](https://img.shields.io/badge/tests-passing-brightgreen)
   ```

## Support

If you encounter issues:
1. Check GitHub documentation: https://docs.github.com
2. Search Stack Overflow
3. Open an issue in the repository

Happy coding! 🚀
