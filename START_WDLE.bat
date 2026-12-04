@echo off
title WDLE Website Launcher
cd /d "%~dp0"

echo ======================================
echo       WDLE WEBSITE STARTING
echo ======================================

REM Check whether server is already running
powershell -NoProfile -Command "if (Test-NetConnection localhost -Port 3000 -InformationLevel Quiet) { exit 0 } else { exit 1 }"

if %errorlevel%==0 (
    echo WDLE server is already running.
    start "" "http://localhost:3000"
    exit
)

REM Start server in a separate terminal
start "WDLE Server" cmd /k "cd /d "%~dp0" && npx prisma generate && npx next dev -p 3000"

echo Waiting for WDLE server...

REM Wait until server responds
powershell -NoProfile -Command "$ready=$false; for($i=0;$i -lt 60;$i++){ try { $r=Invoke-WebRequest 'http://localhost:3000' -TimeoutSec 2 -UseBasicParsing; $ready=$true; break } catch { Start-Sleep -Seconds 2 } }; if($ready){ exit 0 } else { exit 1 }"

if %errorlevel% neq 0 (
    echo.
    echo Server did not respond. Check the WDLE Server terminal.
    pause
    exit
)

start "" "http://localhost:3000"
exit