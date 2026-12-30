@echo off
title Staff Data Engineer - Local Prep Hub
cd /d "%~dp0"

if not exist "node_modules" (
  echo [1/3] Installing local dependencies...
  call npm.cmd install
  if errorlevel 1 goto error
)

if not exist "dist" (
  echo [2/3] Building local static app...
  call npm.cmd run build
  if errorlevel 1 goto error
)

echo [3/3] Starting local Prep Hub at http://127.0.0.1:4173 ...
echo Keep this window open while studying. Press Ctrl+C to stop.
start "" "http://127.0.0.1:4173"
call npm.cmd run preview
goto end

:error
echo.
echo Setup failed. Check the message above.
pause

:end
