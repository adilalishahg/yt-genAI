@echo off
echo === Git Repository Setup ===
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing git repository...
    git init
) else (
    echo Git repository already initialized
)

REM Add all files
echo.
echo Adding files to git...
git add .

REM Create initial commit
echo.
echo Creating initial commit...
git commit -m "chore: initial commit with complete project setup" -m "- Added frontend with React, TypeScript, Vite" -m "- Added backend with Node.js, Express, MongoDB" -m "- Implemented authentication system" -m "- Added testing setup (Vitest, Jest)" -m "- Added CI/CD pipelines (GitHub Actions)" -m "- Added comprehensive documentation" -m "- Configured linting and type checking"

REM Check if remote exists
git remote | findstr origin >nul
if %errorlevel% equ 0 (
    echo.
    echo Remote 'origin' already exists
    git remote -v
) else (
    echo.
    echo No remote repository configured
    echo To add a remote repository, run:
    echo git remote add origin ^<your-repository-url^>
)

echo.
echo === Setup Complete! ===
echo.
echo Next steps:
echo 1. Create a repository on GitHub
echo 2. Add remote: git remote add origin ^<your-repo-url^>
echo 3. Push code: git push -u origin main
echo.
echo Or if remote is already added:
echo git push -u origin main
echo.
pause
