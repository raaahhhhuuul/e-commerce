@echo off
echo ========================================
echo   DataMart E-commerce System Startup
echo   MySQL + Real-time Analytics
echo ========================================
echo.

echo [1/3] Starting Backend Server (Port 5000)...
start "DataMart Backend" cmd /k "cd backend && npm start"
timeout /t 5 /nobreak > nul

echo [2/3] Starting User Frontend (Port 3000)...
start "DataMart Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   All Services Starting...
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo User Frontend: http://localhost:3000
echo Analytics Dashboard: http://localhost:3000 (Navigate to Analytics page)
echo.
echo Press any key to close this window...
pause > nul
