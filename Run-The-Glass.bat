@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required. Install the LTS version from https://nodejs.org then run this again. & pause & exit /b 1)
if not exist node_modules (echo Installing, this takes a minute... & call npm install)
start "" /min cmd /c "npm start"
