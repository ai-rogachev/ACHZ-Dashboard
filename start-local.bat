@echo off
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
    set "PYTHON_CMD=py -3"
) else (
    where python >nul 2>nul
    if %errorlevel%==0 (
        set "PYTHON_CMD=python"
    ) else (
        echo Python 3 is not installed or is not available in PATH.
        echo Install Python 3, then run this script again.
        pause
        exit /b 1
    )
)

start "" "http://localhost:8000/"

%PYTHON_CMD% -m http.server 8000 --bind 127.0.0.1
if %errorlevel% neq 0 (
    echo.
    echo The server could not start.
    echo Port 8000 may be occupied, or Python may be unavailable.
    echo Close the existing server or stop the process using port 8000, then try again.
    pause
)
