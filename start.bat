@echo off
echo Starting DataMart Application...
echo.

REM Check if ports are available
echo Checking if ports are available...
netstat -ano | findstr :3000 >nul
if %errorlevel% == 0 (
    echo Port 3000 is already in use. Please stop the existing process.
    pause
    exit /b 1
)

netstat -ano | findstr :5000 >nul
if %errorlevel% == 0 (
    echo Port 5000 is already in use. Attempting to stop existing process...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
        taskkill /PID %%a /F >nul 2>&1
    )
    timeout /t 2 >nul
)

echo.
echo Starting Backend Server (Port 5000)...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo Waiting for backend to start...
timeout /t 3 >nul

echo.
echo Starting Frontend Server (Port 3000)...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo ✅ DataMart Application is starting!
echo.
echo 🔗 Frontend: http://localhost:3000
echo 🔗 Backend API: http://localhost:5000/api
echo 🔗 Current Frontend (if running): http://localhost:3002
echo.
echo Press any key to close this window...
pause >nul
