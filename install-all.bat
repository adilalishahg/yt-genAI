@echo off
echo ================================
echo   Installing All Dependencies
echo ================================
echo.

REM Check Node.js
echo Checking Node.js version...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

node -v
echo.

REM Install Frontend Dependencies
echo Installing Frontend Dependencies...
cd frontend
if exist package.json (
    call npm install
    if %errorlevel% equ 0 (
        echo [SUCCESS] Frontend dependencies installed successfully
        echo.
    ) else (
        echo [ERROR] Frontend installation failed
        echo.
        cd ..
        pause
        exit /b 1
    )
) else (
    echo [ERROR] package.json not found in frontend directory
    echo.
    cd ..
    pause
    exit /b 1
)
cd ..

REM Install Backend Dependencies
echo Installing Backend Dependencies...
cd backend
if exist package.json (
    call npm install
    if %errorlevel% equ 0 (
        echo [SUCCESS] Backend dependencies installed successfully
        echo.
    ) else (
        echo [ERROR] Backend installation failed
        echo.
        cd ..
        pause
        exit /b 1
    )
) else (
    echo [ERROR] package.json not found in backend directory
    echo.
    cd ..
    pause
    exit /b 1
)
cd ..

REM Setup Environment Files
echo Setting up environment files...

if not exist frontend\.env (
    if exist frontend\.env.example (
        copy frontend\.env.example frontend\.env >nul
        echo [SUCCESS] Created frontend\.env
    )
)

if not exist backend\.env (
    if exist backend\.env.example (
        copy backend\.env.example backend\.env >nul
        echo [SUCCESS] Created backend\.env
    )
)

echo.
echo ================================
echo   Installation Complete! 🎉
echo ================================
echo.

echo Next steps:
echo 1. Configure environment variables in .env files
echo 2. Start MongoDB: mongod
echo 3. Start Redis: redis-server
echo 4. Start backend: cd backend ^&^& npm run dev
echo 5. Start frontend: cd frontend ^&^& npm run dev
echo.
echo Or use Docker:
echo docker-compose up -d
echo.
pause
