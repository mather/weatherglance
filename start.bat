@echo off
REM WeatherGlance Launcher Script for Windows
REM This script checks for Deno and launches the application

echo.
echo ⛅ WeatherGlance Launcher
echo ==========================
echo.

REM Check if Deno is installed
where deno >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Deno is not installed!
    echo.
    echo Please install Deno first:
    echo   irm https://deno.land/install.ps1 ^| iex
    echo.
    echo Or visit: https://deno.land/#installation
    echo.
    echo See INSTALL.md for detailed instructions.
    pause
    exit /b 1
)

REM Show Deno version
echo ✅ Deno found
deno --version
echo.

REM Check which mode to use
echo Starting WeatherGlance in web server mode...
echo.
echo 📍 Opening at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the application
deno run --allow-net --allow-read --unstable-webgpu main.ts

pause
