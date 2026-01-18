@echo off
REM ============================================
REM SPLIT - Start Local Development Server
REM Windows Batch Script
REM ============================================

echo.
echo ========================================
echo   SPLIT - Development Server Starter
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found!
    echo Please install Python from https://www.python.org/
    echo Make sure to add Python to PATH during installation
    pause
    exit /b 1
)

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0

REM Change to the script directory
cd /d "%SCRIPT_DIR%"

echo [OK] Python found!
echo.
echo Starting development server...
echo.
echo ========================================
echo   Server is running!
echo   URL: http://localhost:8000
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start Python HTTP server on port 8000
python -m http.server 8000

pause
