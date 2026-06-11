@echo off
echo Stopping DataMart Application...
echo.

echo Stopping processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    taskkill /PID %%a /F >nul 2>&1
    if %errorlevel% == 0 echo ✅ Stopped process on port 3000
)

echo Stopping processes on port 3002...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3002') do (
    taskkill /PID %%a /F >nul 2>&1
    if %errorlevel% == 0 echo ✅ Stopped process on port 3002
)

echo Stopping processes on port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    taskkill /PID %%a /F >nul 2>&1
    if %errorlevel% == 0 echo ✅ Stopped process on port 5000
)

echo.
echo ✅ All DataMart processes stopped!
echo.
pause
